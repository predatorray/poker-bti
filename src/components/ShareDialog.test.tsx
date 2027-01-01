import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LangContext } from '../i18n/useLangContext';
import { SupportedLanguages } from '../i18n/translations.type';
import { SITE_URL } from '../seo/site';
import ShareDialog from './ShareDialog';

const TEXT = '我是 NSGI & co';
const HOME = 'http://localhost/';

function renderDialog(lang: SupportedLanguages = 'zh') {
  render(
    <LangContext.Provider value={{ lang, setLang: () => {} }}>
      <ShareDialog open onClose={() => {}} text={TEXT} image="NSGI" />
    </LangContext.Provider>,
  );
}

function targetIds(): string[] {
  return within(screen.getByTestId('share-targets'))
    .getAllByTestId(/^share-target-/)
    .map((el) => el.getAttribute('data-testid')!.replace('share-target-', ''));
}

function query(id: string) {
  const { searchParams } = new URL(screen.getByTestId(`share-target-${id}`).getAttribute('href')!);
  return Object.fromEntries(Array.from(searchParams.entries()));
}

describe('ShareDialog', () => {
  afterEach(() => jest.restoreAllMocks());

  test('offers every network, with the local ones first', () => {
    const china = ['wechat', 'weibo', 'qq', 'qzone', 'douban'];
    const global = ['x', 'facebook', 'whatsapp', 'telegram', 'reddit'];
    renderDialog('zh');
    expect(targetIds()).toEqual([...china, ...global]);
  });

  test.each(['en', 'zh-hant'] as const)('%s visitors see the global networks first', (lang) => {
    renderDialog(lang);
    expect(targetIds()[0]).toBe('x');
    expect(targetIds()).toContain('wechat');
  });

  test('passes the link, message and localized card to each Chinese network', () => {
    renderDialog();
    const image = `${SITE_URL}/og/zh/NSGI.jpg`;
    const card = { url: HOME, title: 'Poker BTI', summary: TEXT, pics: image };
    expect(query('weibo')).toEqual({ url: HOME, title: TEXT, pic: image });
    expect(query('qq')).toEqual(card);
    expect(query('qzone')).toEqual(card);
    expect(query('douban')).toEqual({ href: HOME, name: 'Poker BTI', text: TEXT, image });
  });

  test('WeChat copies the message and explains what to do next', async () => {
    const user = userEvent.setup();
    renderDialog();
    await user.click(screen.getByTestId('share-target-wechat'));
    expect(await screen.findByTestId('share-wechat-hint')).toHaveTextContent('已复制');
    expect(await navigator.clipboard.readText()).toBe(`${TEXT} ${HOME}`);
  });

  test('WeChat does not claim to have copied when the clipboard is blocked', async () => {
    const user = userEvent.setup();
    jest.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    renderDialog();
    await user.click(screen.getByTestId('share-target-wechat'));
    const hint = await screen.findByTestId('share-wechat-hint');
    expect(hint).toHaveTextContent('二维码');
    expect(hint).not.toHaveTextContent('已复制');
  });

  test("inside WeChat, points to the app's own share menu", async () => {
    const user = userEvent.setup();
    jest.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 MicroMessenger/8.0.50');
    renderDialog();
    await user.click(screen.getByTestId('share-target-wechat'));
    expect(await screen.findByTestId('share-wechat-hint')).toHaveTextContent('右上角');
  });
});
