import { useTranslations } from 'next-intl';
import { Separator } from '@/components/ui/shadcn/separator';
import { AppConfig } from '@/config/AppConfig';
import { Link } from '@/libs/I18nNavigation';

export const BaseTemplate = (props: {
  leftNav: React.ReactNode;
  rightNav?: React.ReactNode;
  children: React.ReactNode;
}) => {
  const t = useTranslations('BaseTemplate');
  const year = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold">{AppConfig.name}</span>
            </Link>
            <nav className="hidden md:flex" aria-label={t('main-navigation')}>
              <ul className="flex items-center gap-6">
                {props.leftNav}
              </ul>
            </nav>
          </div>

          <nav>
            <ul className="flex items-center gap-4">
              {props.rightNav}
            </ul>
          </nav>
        </div>
      </header>

      <div className="flex-1 px-4">
        {props.children}
      </div>

      <footer className="mt-auto border-t bg-muted/30 px-4">
        <div className="container py-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-sm font-semibold">{AppConfig.name}</p>
              <p className="text-sm text-muted-foreground">{t('description')}</p>
            </div>

            <Separator className="md:hidden" />

            <div className="text-center text-sm text-muted-foreground md:text-right">
              <p>
                {t('copyright', { year, appName: AppConfig.name })}
              </p>
              <p className="mt-1">
                {t.rich('made-with', {
                  author: () => (
                    <a
                      href="https://nextjs-boilerplate.com"
                      className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      Next.js Boilerplate
                    </a>
                  ),
                })}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
