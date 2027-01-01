import { localizePath, splitLocalePath } from './localePath';

describe('splitLocalePath', () => {
  test.each([
    ['/', 'en', '/'],
    ['/test/', 'en', '/test/'],
    ['/zh', 'zh', '/'],
    ['/zh/', 'zh', '/'],
    ['/zh/result/NSGI/', 'zh', '/result/NSGI/'],
    ['/zh-hant', 'zh-hant', '/'],
    ['/zh-hant/result/NSGI/', 'zh-hant', '/result/NSGI/'],
    ['/zhou/', 'en', '/zhou/'],
  ])('%s -> %s %s', (pathname, lang, path) => {
    expect(splitLocalePath(pathname)).toEqual({ lang, path });
  });
});

describe('localizePath', () => {
  test.each([
    ['/', 'en', '/'],
    ['/', 'zh', '/zh/'],
    ['/', 'zh-hant', '/zh-hant/'],
    ['/test', 'en', '/test/'],
    ['/result/NSGI/', 'zh', '/zh/result/NSGI/'],
    ['/glossary/#outs', 'zh', '/zh/glossary/#outs'],
    ['/glossary#outs', 'en', '/glossary/#outs'],
  ] as const)('%s in %s -> %s', (path, lang, expected) => {
    expect(localizePath(path, lang)).toBe(expected);
  });
});
