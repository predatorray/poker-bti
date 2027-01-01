import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import ShareIcon from '@mui/icons-material/Share';
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TelegramIcon from '@mui/icons-material/Telegram';
import RedditIcon from '@mui/icons-material/Reddit';
import QRCode from 'react-qr-code';
import useLangContext, { useT } from '../i18n/useLangContext';
import { SupportedLanguages, Translations } from '../i18n/translations.type';
import { SITE_NAME, ogImageUrl } from '../seo/site';
import { INK } from '../theme';
import { DoubanIcon, QQIcon, QzoneIcon, WeChatIcon, WeiboIcon } from './brandIcons';

interface ShareDialogProps {
  open: boolean;
  onClose: () => void;
  /** Optional message to share alongside the URL (e.g. result text). */
  text?: string;
  /** Name of the social card to attach, as in `<Seo image>`. */
  image?: string;
}

function getHomeUrl(): string {
  if (typeof window === 'undefined') return '';
  const base = process.env.PUBLIC_URL || '/';
  const trimmed = base.endsWith('/') ? base : `${base}/`;
  return window.location.origin + trimmed;
}

/** WeChat's built-in browser, where pages are shared from the app's own menu. */
function isInWeChat(): boolean {
  return /MicroMessenger/i.test(navigator.userAgent);
}

interface ShareContent {
  url: string;
  text: string;
  /** Absolute URL of the social card. */
  image: string;
}

interface ShareTarget {
  id: string;
  name: (t: Translations) => string;
  color: string;
  /** Icon colour, white unless the brand colour is too light for it. */
  iconColor?: string;
  Icon: React.ComponentType<{ fontSize?: 'small' | 'inherit' | 'medium' | 'large' }>;
  /** Omitted for WeChat, which has no web share page. */
  href?: (content: ShareContent) => string;
}

function shareLink(base: string, params: Record<string, string>): string {
  const query = Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  return `${base}?${query}`;
}

const GLOBAL_TARGETS: ShareTarget[] = [
  {
    id: 'x',
    name: () => 'X',
    color: '#000000',
    Icon: XIcon,
    href: ({ url, text }) => shareLink('https://twitter.com/intent/tweet', { text, url }),
  },
  {
    id: 'facebook',
    name: () => 'Facebook',
    color: '#1877F2',
    Icon: FacebookIcon,
    href: ({ url }) => shareLink('https://www.facebook.com/sharer/sharer.php', { u: url }),
  },
  {
    id: 'whatsapp',
    name: () => 'WhatsApp',
    color: '#25D366',
    Icon: WhatsAppIcon,
    href: ({ url, text }) => shareLink('https://wa.me/', { text: `${text} ${url}` }),
  },
  {
    id: 'telegram',
    name: () => 'Telegram',
    color: '#229ED9',
    Icon: TelegramIcon,
    href: ({ url, text }) => shareLink('https://t.me/share/url', { url, text }),
  },
  {
    id: 'reddit',
    name: () => 'Reddit',
    color: '#FF4500',
    Icon: RedditIcon,
    href: ({ url, text }) => shareLink('https://www.reddit.com/submit', { url, title: text }),
  },
];

const CHINA_TARGETS: ShareTarget[] = [
  {
    id: 'wechat',
    name: (t) => t.share_networks.wechat,
    color: '#07C160',
    Icon: WeChatIcon,
  },
  {
    id: 'weibo',
    name: (t) => t.share_networks.weibo,
    color: '#E6162D',
    Icon: WeiboIcon,
    href: ({ url, text, image }) =>
      shareLink('https://service.weibo.com/share/share.php', { url, title: text, pic: image }),
  },
  {
    id: 'qq',
    name: (t) => t.share_networks.qq,
    color: '#12B7F5',
    Icon: QQIcon,
    href: ({ url, text, image }) =>
      shareLink('https://connect.qq.com/widget/shareqq/index.html', {
        url,
        title: SITE_NAME,
        summary: text,
        pics: image,
      }),
  },
  {
    id: 'qzone',
    name: (t) => t.share_networks.qzone,
    color: '#FECE00',
    iconColor: INK,
    Icon: QzoneIcon,
    href: ({ url, text, image }) =>
      shareLink('https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey', {
        url,
        title: SITE_NAME,
        summary: text,
        pics: image,
      }),
  },
  {
    id: 'douban',
    name: (t) => t.share_networks.douban,
    color: '#2D963D',
    Icon: DoubanIcon,
    href: ({ url, text, image }) =>
      shareLink('https://www.douban.com/share/service', {
        href: url,
        name: SITE_NAME,
        text,
        image,
      }),
  },
];

/**
 * Every network is offered in every language; the local ones come first. In Taiwan and
 * Hong Kong those are the global ones.
 */
const TARGETS: Record<SupportedLanguages, ShareTarget[]> = {
  en: [...GLOBAL_TARGETS, ...CHINA_TARGETS],
  zh: [...CHINA_TARGETS, ...GLOBAL_TARGETS],
  'zh-hant': [...GLOBAL_TARGETS, ...CHINA_TARGETS],
};

export default function ShareDialog({ open, onClose, text, image = 'home' }: ShareDialogProps) {
  const t = useT();
  const { lang } = useLangContext();
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [wechatHint, setWechatHint] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setUrl(getHomeUrl());
      setCopied(false);
      setWechatHint(null);
      setCanNativeShare(
        typeof navigator !== 'undefined' && typeof navigator.share === 'function',
      );
    }
  }, [open]);

  const shareText = text || t.share_default_text;
  const content: ShareContent = { url, text: shareText, image: ogImageUrl(image, lang) };

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback: select the input — user can copy manually
      const input = document.getElementById(
        'share-dialog-link-input',
      ) as HTMLInputElement | null;
      if (input) {
        input.focus();
        input.select();
      }
    }
  }

  async function handleWeChat() {
    if (isInWeChat()) {
      setWechatHint(t.share_wechat_in_app);
      return;
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      setWechatHint(`${t.share_wechat_copied}\n${t.share_wechat_scan}`);
    } catch {
      // Nothing was copied, so only offer the QR code.
      setWechatHint(t.share_wechat_scan);
    }
  }

  async function handleNativeShare() {
    try {
      await navigator.share({
        title: t.app_title,
        text: shareText,
        url,
      });
    } catch {
      // User cancelled or share failed — no-op.
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      data-testid="share-dialog"
    >
      <DialogTitle sx={{ pr: 6 }}>
        {t.share_title}
        <IconButton
          onClick={onClose}
          aria-label="close"
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Stack spacing={3} sx={{ pt: 1 }}>
          <TextField
            id="share-dialog-link-input"
            value={url}
            label={t.share_link_label}
            fullWidth
            slotProps={{
              input: {
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <Tooltip title={copied ? t.share_copied : t.share_copy}>
                      <IconButton
                        onClick={handleCopy}
                        aria-label={t.share_copy}
                        data-testid="share-copy-button"
                        edge="end"
                      >
                        {copied ? (
                          <CheckIcon fontSize="small" color="success" />
                        ) : (
                          <ContentCopyIcon fontSize="small" />
                        )}
                      </IconButton>
                    </Tooltip>
                  </InputAdornment>
                ),
              },
            }}
            data-testid="share-link-field"
            onFocus={(e) => e.target.select()}
          />

          <Box>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', display: 'block', mb: 1 }}
            >
              {t.share_via}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: 'wrap' }}
              data-testid="share-targets"
            >
              {TARGETS[lang].map(({ id, name, color, iconColor = '#fff', Icon, href }) => {
                const label = t.share_on(name(t));
                const action = href
                  ? {
                      component: 'a',
                      href: href(content),
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    }
                  : { onClick: handleWeChat };
                return (
                  <Tooltip key={id} title={label}>
                    <IconButton
                      {...action}
                      aria-label={label}
                      data-testid={`share-target-${id}`}
                      sx={{
                        color: iconColor,
                        bgcolor: color,
                        '&:hover': { bgcolor: color, opacity: 0.85 },
                      }}
                    >
                      <Icon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                );
              })}
              {canNativeShare && (
                <Tooltip title={t.share_native}>
                  <IconButton
                    onClick={handleNativeShare}
                    aria-label={t.share_native}
                    data-testid="share-target-native"
                    sx={{
                      color: 'text.primary',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <ShareIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            </Stack>
            {wechatHint && (
              <Alert
                severity="success"
                icon={<WeChatIcon fontSize="inherit" />}
                sx={{ mt: 2, whiteSpace: 'pre-line' }}
                data-testid="share-wechat-hint"
              >
                {wechatHint}
              </Alert>
            )}
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {t.share_scan_hint}
            </Typography>
            <Box
              sx={{
                p: 2,
                bgcolor: '#fff',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
              }}
              data-testid="share-qrcode"
            >
              {url && (
                <QRCode
                  value={url}
                  size={180}
                  bgColor="#ffffff"
                  fgColor="#1a1a1a"
                />
              )}
            </Box>
          </Box>

          <Button onClick={onClose} fullWidth variant="text" color="inherit">
            {t.share_close}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
