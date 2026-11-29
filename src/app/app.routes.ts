import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '404-2',
    title: 'Page Not Found 2 | Simply',
    data: {
      header: 'dark',
      footer: 'big',
      description: 'This page could not be found. Search the site or go back to the Simply home page.',
    },
    loadComponent: () => import('./pages/utility/not-found-2/not-found-2.page').then((m) => m.NotFound2Page),
  },
  {
    path: '404',
    title: 'Page Not Found | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'Page not found. The page you are looking for may have moved. Go back to the Simply home page.',
    },
    loadComponent: () => import('./pages/utility/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
  {
    path: 'about-2',
    title: 'About 2 | Simply',
    data: {
      header: 'topbar',
      footer: 'light',
      description: 'How Simply works: our mission, vision and values, the studio timeline and the people who design and build for brands across Australia.',
    },
    loadComponent: () => import('./pages/company/about-2/about-2.page').then((m) => m.About2Page),
  },
  {
    path: 'about-3',
    title: 'About 3 | Simply',
    data: {
      header: 'dark',
      footer: 'big',
      description: 'Inside the Simply studio: our approach, culture, awards and a short film about how we turn ideas into brands people remember.',
    },
    loadComponent: () => import('./pages/company/about-3/about-3.page').then((m) => m.About3Page),
  },
  {
    path: 'about',
    title: 'About Us | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Meet Simply, a small Melbourne studio founded in 2014. Our story, values and the team behind 250+ brand, web and app projects.',
    },
    loadComponent: () => import('./pages/company/about/about.page').then((m) => m.AboutPage),
  },
  {
    path: 'account-login',
    title: 'Login & Register | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Log in to your Simply Store account or create a new one to track orders and save favourites.',
    },
    loadComponent: () => import('./pages/shop/account-login/account-login.page').then((m) => m.AccountLoginPage),
  },
  {
    path: 'blog-classic',
    title: 'Blog Classic | Simply',
    data: {
      header: 'topbar',
      footer: 'dark',
      description: 'The Simply journal in a classic blog layout: full-width posts on branding, design and digital growth.',
    },
    loadComponent: () => import('./pages/blog/blog-classic/blog-classic.page').then((m) => m.BlogClassicPage),
  },
  {
    path: 'blog-details-full',
    title: 'Blog Details Full Width | Simply',
    data: {
      header: 'floating',
      footer: 'light',
      description: 'A full-width article from the Simply blog on design and development, with related posts and comments.',
    },
    loadComponent: () => import('./pages/blog/blog-details-full/blog-details-full.page').then((m) => m.BlogDetailsFullPage),
  },
  {
    path: 'blog-details-left',
    title: 'Blog Details with Left Sidebar | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'A practical guide from the Simply blog with a left sidebar of categories, recent posts and tags.',
    },
    loadComponent: () => import('./pages/blog/blog-details-left/blog-details-left.page').then((m) => m.BlogDetailsLeftPage),
  },
  {
    path: 'blog-details',
    title: 'How we make websites load in under one second | Simply',
    data: {
      header: 'topbar',
      footer: 'minimal',
      description: 'How we make websites load in under one second: the images, fonts, code and hosting choices behind fast sites.',
    },
    loadComponent: () => import('./pages/blog/blog-details/blog-details.page').then((m) => m.BlogDetailsPage),
  },
  {
    path: 'blog-grid-left',
    title: 'Blog Grid with Left Sidebar | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Read our latest posts on brand, web and marketing, with a sidebar of categories and popular articles on the left.',
    },
    loadComponent: () => import('./pages/blog/blog-grid-left/blog-grid-left.page').then((m) => m.BlogGridLeftPage),
  },
  {
    path: 'blog-grid-sidebar',
    title: 'Blog Grid with Sidebar | Simply',
    data: {
      header: 'topbar',
      footer: 'minimal',
      description: 'Latest articles from the Simply studio on design, development and growth, with categories, tags and search.',
    },
    loadComponent: () => import('./pages/blog/blog-grid-sidebar/blog-grid-sidebar.page').then((m) => m.BlogGridSidebarPage),
  },
  {
    path: 'blog-grid',
    title: 'Blog Grid | Simply',
    data: {
      header: 'topbar',
      footer: 'minimal',
      description: 'The Simply blog: practical articles on branding, web design, development and marketing for growing businesses.',
    },
    loadComponent: () => import('./pages/blog/blog-grid/blog-grid.page').then((m) => m.BlogGridPage),
  },
  {
    path: 'blog-list',
    title: 'Blog List | Simply',
    data: {
      header: 'floating',
      footer: 'light',
      description: 'Articles from the Simply studio in a list view: design tips, development guides and marketing ideas.',
    },
    loadComponent: () => import('./pages/blog/blog-list/blog-list.page').then((m) => m.BlogListPage),
  },
  {
    path: 'blog-masonry',
    title: 'Blog Masonry | Simply',
    data: {
      header: 'transparent',
      footer: 'minimal',
      description: 'Ideas and insights from our studio in a masonry grid: branding, UX, development and marketing.',
    },
    loadComponent: () => import('./pages/blog/blog-masonry/blog-masonry.page').then((m) => m.BlogMasonryPage),
  },
  {
    path: 'career-details',
    title: 'Senior Product Designer - Careers | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Senior Product Designer at Simply, Melbourne (hybrid). Role, responsibilities, what we offer and how to apply.',
    },
    loadComponent: () => import('./pages/company/career-details/career-details.page').then((m) => m.CareerDetailsPage),
  },
  {
    path: 'careers',
    title: 'Careers | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Join Simply. Open design, development and marketing roles in Melbourne and remote, with flexible hours and real growth.',
    },
    loadComponent: () => import('./pages/company/careers/careers.page').then((m) => m.CareersPage),
  },
  {
    path: 'cart-empty',
    title: 'Your Cart is Empty | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Your Simply Store cart is empty. Find something you love in our latest arrivals and best sellers.',
    },
    loadComponent: () => import('./pages/shop/cart-empty/cart-empty.page').then((m) => m.CartEmptyPage),
  },
  {
    path: 'cart',
    title: 'Cart | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Your Simply Store shopping cart. Review items, update quantities and see shipping before checkout.',
    },
    loadComponent: () => import('./pages/shop/cart/cart.page').then((m) => m.CartPage),
  },
  {
    path: 'checkout',
    title: 'Checkout | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Secure checkout at Simply Store. Enter shipping details and pay by card or PayPal.',
    },
    loadComponent: () => import('./pages/shop/checkout/checkout.page').then((m) => m.CheckoutPage),
  },
  {
    path: 'clients',
    title: 'Clients | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Brands we have worked with, from startups to established companies, plus short case stories and what our clients say.',
    },
    loadComponent: () => import('./pages/company/clients/clients.page').then((m) => m.ClientsPage),
  },
  {
    path: 'coming-soon',
    title: 'Coming Soon | Simply',
    data: {
      header: 'none',
      footer: 'none',
      description: 'Something new is coming from Simply. Leave your email and be the first to know when we launch.',
    },
    loadComponent: () => import('./pages/utility/coming-soon/coming-soon.page').then((m) => m.ComingSoonPage),
  },
  {
    path: 'contact-2',
    title: 'Contact 2 | Simply',
    data: {
      header: 'topbar',
      footer: 'light',
      description: 'Start a project with Simply. Tell us about your goals and budget and we will reply within one business day.',
    },
    loadComponent: () => import('./pages/contact/contact-2/contact-2.page').then((m) => m.Contact2Page),
  },
  {
    path: 'contact-3',
    title: 'Contact 3 | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'Get in touch with our Melbourne and Sydney offices. Addresses, opening hours, phone numbers and a quick contact form.',
    },
    loadComponent: () => import('./pages/contact/contact-3/contact-3.page').then((m) => m.Contact3Page),
  },
  {
    path: 'contact',
    title: 'Contact | Simply',
    data: {
      header: 'transparent',
      footer: 'big',
      description: 'Contact Simply in Melbourne. Send us a message, call +61 3 9000 0000 or visit our studio at 120 Collins Street.',
    },
    loadComponent: () => import('./pages/contact/contact/contact.page').then((m) => m.ContactPage),
  },
  {
    path: 'elements-alerts',
    title: 'Alerts & Modals - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Alerts, modals, toasts and video popups in the Simply template.',
    },
    loadComponent: () => import('./pages/elements/elements-alerts/elements-alerts.page').then((m) => m.ElementsAlertsPage),
  },
  {
    path: 'elements-buttons',
    title: 'Buttons - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Button styles in the Simply template: primary, accent, outline, ghost, sizes, icons and button groups.',
    },
    loadComponent: () => import('./pages/elements/elements-buttons/elements-buttons.page').then((m) => m.ElementsButtonsPage),
  },
  {
    path: 'elements-counters',
    title: 'Counters - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Counters, progress bars and countdowns in the Simply template.',
    },
    loadComponent: () => import('./pages/elements/elements-counters/elements-counters.page').then((m) => m.ElementsCountersPage),
  },
  {
    path: 'elements-cta',
    title: 'Call to Action - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Call to action sections in the Simply template.',
    },
    loadComponent: () => import('./pages/elements/elements-cta/elements-cta.page').then((m) => m.ElementsCtaPage),
  },
  {
    path: 'elements-forms',
    title: 'Forms - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Form elements in the Simply template: inputs, selects, checkboxes, radios, swatches, ranges and validation.',
    },
    loadComponent: () => import('./pages/elements/elements-forms/elements-forms.page').then((m) => m.ElementsFormsPage),
  },
  {
    path: 'elements-icon-boxes',
    title: 'Icon Boxes - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Icon boxes and feature cards in the Simply template, in light and dark styles.',
    },
    loadComponent: () => import('./pages/elements/elements-icon-boxes/elements-icon-boxes.page').then((m) => m.ElementsIconBoxesPage),
  },
  {
    path: 'elements-pricing',
    title: 'Pricing - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Pricing tables and packages in the Simply template, with a monthly and yearly switch.',
    },
    loadComponent: () => import('./pages/elements/elements-pricing/elements-pricing.page').then((m) => m.ElementsPricingPage),
  },
  {
    path: 'elements-tabs',
    title: 'Tabs & Accordions - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Tabs, pills and accordions in the Simply template.',
    },
    loadComponent: () => import('./pages/elements/elements-tabs/elements-tabs.page').then((m) => m.ElementsTabsPage),
  },
  {
    path: 'elements-team',
    title: 'Team - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Team member cards in the Simply template with photos, roles and social links.',
    },
    loadComponent: () => import('./pages/elements/elements-team/elements-team.page').then((m) => m.ElementsTeamPage),
  },
  {
    path: 'elements-testimonials',
    title: 'Testimonials - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Testimonial layouts in the Simply template: cards, sliders and quotes.',
    },
    loadComponent: () => import('./pages/elements/elements-testimonials/elements-testimonials.page').then((m) => m.ElementsTestimonialsPage),
  },
  {
    path: 'elements-typography',
    title: 'Typography - Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Typography in the Simply template: headings, lead text, lists, quotes, inline styles and highlighted words.',
    },
    loadComponent: () => import('./pages/elements/elements-typography/elements-typography.page').then((m) => m.ElementsTypographyPage),
  },
  {
    path: 'elements',
    title: 'Elements | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'All Simply UI elements in one place: buttons, typography, forms, tabs, counters, pricing, team and more.',
    },
    loadComponent: () => import('./pages/elements/elements/elements.page').then((m) => m.ElementsPage),
  },
  {
    path: 'faq-2',
    title: 'FAQ 2 | Simply',
    data: {
      header: 'topbar',
      footer: 'light',
      description: 'Frequently asked questions grouped by topic: getting started, projects, payments, hosting and support. Still unsure? Ask our team.',
    },
    loadComponent: () => import('./pages/services/faq-2/faq-2.page').then((m) => m.Faq2Page),
  },
  {
    path: 'faq',
    title: 'FAQ | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'Answers to common questions about working with Simply: timelines, pricing, process, support and what happens after your site goes live.',
    },
    loadComponent: () => import('./pages/services/faq/faq.page').then((m) => m.FaqPage),
  },
  {
    path: 'footer-style-1',
    title: 'Footer Style 1 - Dark Columns Footer | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Footer style 1 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/footer-style-1/footer-style-1.page').then((m) => m.FooterStyle1Page),
  },
  {
    path: 'footer-style-2',
    title: 'Footer Style 2 - Light Newsletter Footer | Simply',
    data: {
      header: 'floating',
      footer: 'light',
      description: 'Footer style 2 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/footer-style-2/footer-style-2.page').then((m) => m.FooterStyle2Page),
  },
  {
    path: 'footer-style-3',
    title: 'Footer Style 3 - Minimal Footer | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'Footer style 3 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/footer-style-3/footer-style-3.page').then((m) => m.FooterStyle3Page),
  },
  {
    path: 'footer-style-4',
    title: 'Footer Style 4 - Big Call to Action Footer | Simply',
    data: {
      header: 'floating',
      footer: 'big',
      description: 'Footer style 4 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/footer-style-4/footer-style-4.page').then((m) => m.FooterStyle4Page),
  },
  {
    path: 'footers',
    title: 'Footer Styles | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'All footer styles in the Simply template.',
    },
    loadComponent: () => import('./pages/elements/footers/footers.page').then((m) => m.FootersPage),
  },
  {
    path: 'forgot-password',
    title: 'Reset Password | Simply',
    data: {
      header: 'none',
      footer: 'none',
      description: 'Reset the password for your Simply account.',
    },
    loadComponent: () => import('./pages/auth/forgot-password/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    path: 'gallery-carousel',
    title: 'Gallery Carousel | Simply',
    data: {
      header: 'dark',
      footer: 'big',
      description: 'Our studio and project photos in a sliding carousel with thumbnails.',
    },
    loadComponent: () => import('./pages/services/gallery-carousel/gallery-carousel.page').then((m) => m.GalleryCarouselPage),
  },
  {
    path: 'gallery-masonry',
    title: 'Gallery Masonry | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'A masonry photo gallery of our studio life, events and project shoots, with a filter and lightbox.',
    },
    loadComponent: () => import('./pages/services/gallery-masonry/gallery-masonry.page').then((m) => m.GalleryMasonryPage),
  },
  {
    path: 'gallery',
    title: 'Gallery Grid | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Photos from the Simply studio, workshops and projects, shown in a clean grid with a full-screen lightbox.',
    },
    loadComponent: () => import('./pages/services/gallery/gallery.page').then((m) => m.GalleryPage),
  },
  {
    path: 'header-style-1',
    title: 'Header Style 1 - Transparent Header | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Header style 1 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/header-style-1/header-style-1.page').then((m) => m.HeaderStyle1Page),
  },
  {
    path: 'header-style-2',
    title: 'Header Style 2 - Top Bar Header | Simply',
    data: {
      header: 'topbar',
      footer: 'dark',
      description: 'Header style 2 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/header-style-2/header-style-2.page').then((m) => m.HeaderStyle2Page),
  },
  {
    path: 'header-style-3',
    title: 'Header Style 3 - Floating Header | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Header style 3 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/header-style-3/header-style-3.page').then((m) => m.HeaderStyle3Page),
  },
  {
    path: 'header-style-4',
    title: 'Header Style 4 - Dark Header | Simply',
    data: {
      header: 'dark',
      footer: 'dark',
      description: 'Header style 4 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/header-style-4/header-style-4.page').then((m) => m.HeaderStyle4Page),
  },
  {
    path: 'header-style-5',
    title: 'Header Style 5 - Full-screen Menu Header | Simply',
    data: {
      header: 'burger',
      footer: 'dark',
      description: 'Header style 5 of the Simply template, shown on its own.',
    },
    loadComponent: () => import('./pages/elements/header-style-5/header-style-5.page').then((m) => m.HeaderStyle5Page),
  },
  {
    path: 'headers',
    title: 'Header Styles | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'All header styles in the Simply template.',
    },
    loadComponent: () => import('./pages/elements/headers/headers.page').then((m) => m.HeadersPage),
  },
  {
    path: 'home-2',
    title: 'Business Consulting | Simply',
    data: {
      header: 'topbar',
      footer: 'light',
      description: 'Business consulting that turns strategy into growth. Plans, digital tools and hands-on support for Australian small and medium businesses.',
    },
    loadComponent: () => import('./pages/home/home-2/home-2.page').then((m) => m.Home2Page),
  },
  {
    path: 'home-3',
    title: 'Creative Studio | Simply',
    data: {
      header: 'dark',
      footer: 'big',
      description: 'An independent creative studio for brands, spaces and film. See our work, services and process, then start a project with our Melbourne team.',
    },
    loadComponent: () => import('./pages/home/home-3/home-3.page').then((m) => m.Home3Page),
  },
  {
    path: 'home-4',
    title: 'Video Hero | Simply',
    data: {
      header: 'burger',
      footer: 'dark',
      description: 'A digital product studio in Melbourne. We design and build websites, apps and brands that grow, with clear plans and steady support.',
    },
    loadComponent: () => import('./pages/home/home-4/home-4.page').then((m) => m.Home4Page),
  },
  {
    path: 'index',
    title: 'Creative Agency | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Simply is a creative digital studio in Melbourne. Brand identity, websites, apps and marketing for ambitious brands, from first idea to launch.',
    },
    loadComponent: () => import('./pages/home/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'login',
    title: 'Log In | Simply',
    data: {
      header: 'none',
      footer: 'none',
      description: 'Log in to your Simply account.',
    },
    loadComponent: () => import('./pages/auth/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'maintenance',
    title: 'Under Maintenance | Simply',
    data: {
      header: 'none',
      footer: 'none',
      description: 'Simply is down for scheduled maintenance and will be back shortly.',
    },
    loadComponent: () => import('./pages/utility/maintenance/maintenance.page').then((m) => m.MaintenancePage),
  },
  {
    path: 'my-account',
    title: 'My Account | Simply',
    canActivate: [authGuard],
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Manage your Simply Store account: orders, addresses, account details and wishlist.',
    },
    loadComponent: () => import('./pages/shop/my-account/my-account.page').then((m) => m.MyAccountPage),
  },
  {
    path: 'order-received',
    title: 'Order Received | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Thank you for your order at Simply Store. Your order summary and delivery details.',
    },
    loadComponent: () => import('./pages/shop/order-received/order-received.page').then((m) => m.OrderReceivedPage),
  },
  {
    path: 'portfolio-details-2',
    title: 'Lumio Gallery Website - Project Details | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Lumio Gallery case study: a fast, image-led website for a Melbourne art gallery, from concept to launch.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-details-2/portfolio-details-2.page').then((m) => m.PortfolioDetails2Page),
  },
  {
    path: 'portfolio-details-3',
    title: 'Bloom Studio Rebrand - Project Details | Simply',
    data: {
      header: 'transparent',
      footer: 'big',
      description: 'Bloom Studio case study: a fresh brand identity, packaging and website for a growing floral studio.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-details-3/portfolio-details-3.page').then((m) => m.PortfolioDetails3Page),
  },
  {
    path: 'portfolio-details',
    title: 'Quantix Analytics - Project Details | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Quantix Analytics case study: how Simply redesigned a complex SaaS dashboard and raised user activation by 62%.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-details/portfolio-details.page').then((m) => m.PortfolioDetailsPage),
  },
  {
    path: 'portfolio-grid-2',
    title: 'Portfolio Grid 2 Columns | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Selected Simply projects in a two-column grid: brand identities, websites, apps and print work for clients across Australia.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-grid-2/portfolio-grid-2.page').then((m) => m.PortfolioGrid2Page),
  },
  {
    path: 'portfolio-grid-3',
    title: 'Portfolio Grid 3 Columns | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'Browse our portfolio of branding, web, app and print projects in a three-column grid, filtered by category.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-grid-3/portfolio-grid-3.page').then((m) => m.PortfolioGrid3Page),
  },
  {
    path: 'portfolio-grid-4',
    title: 'Portfolio Grid 4 Columns | Simply',
    data: {
      header: 'floating',
      footer: 'dark',
      description: 'A compact four-column view of Simply projects: brand identities, websites, mobile apps and printed work.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-grid-4/portfolio-grid-4.page').then((m) => m.PortfolioGrid4Page),
  },
  {
    path: 'portfolio-list',
    title: 'Portfolio List | Simply',
    data: {
      header: 'floating',
      footer: 'big',
      description: 'Our projects as a list with client, year and services, so you can scan our recent work quickly.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-list/portfolio-list.page').then((m) => m.PortfolioListPage),
  },
  {
    path: 'portfolio-masonry',
    title: 'Portfolio Masonry | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Our portfolio in a masonry layout. Branding, web design, apps and print projects with a quick category filter.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-masonry/portfolio-masonry.page').then((m) => m.PortfolioMasonryPage),
  },
  {
    path: 'portfolio-wide',
    title: 'Portfolio Wide | Simply',
    data: {
      header: 'dark',
      footer: 'big',
      description: 'Full-width showcase of Simply projects: edge-to-edge images of our latest branding, web and app work.',
    },
    loadComponent: () => import('./pages/portfolio/portfolio-wide/portfolio-wide.page').then((m) => m.PortfolioWidePage),
  },
  {
    path: 'pricing-2',
    title: 'Pricing 2 | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Estimate the cost of your project in seconds. Pick the services you need and see a clear price range before you talk to us.',
    },
    loadComponent: () => import('./pages/services/pricing-2/pricing-2.page').then((m) => m.Pricing2Page),
  },
  {
    path: 'pricing',
    title: 'Pricing | Simply',
    data: {
      header: 'topbar',
      footer: 'light',
      description: 'Simple, transparent pricing for websites and brand projects. Compare Starter, Professional and Enterprise plans, billed monthly or yearly.',
    },
    loadComponent: () => import('./pages/services/pricing/pricing.page').then((m) => m.PricingPage),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'How Simply collects, uses and protects your personal information, in line with the Australian Privacy Principles.',
    },
    loadComponent: () => import('./pages/utility/privacy-policy/privacy-policy.page').then((m) => m.PrivacyPolicyPage),
  },
  {
    path: 'product-variable',
    title: 'Trail Canvas Backpack | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Trail Canvas Backpack in four colours and sizes. Water-resistant canvas, padded laptop sleeve and leather trims.',
    },
    loadComponent: () => import('./pages/shop/product-variable/product-variable.page').then((m) => m.ProductVariablePage),
  },
  {
    path: 'product',
    title: 'Studio Monitor Headphones | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Studio Monitor Headphones: open-back sound, soft velour pads and a detachable cable. $149 with free shipping over $99.',
    },
    loadComponent: () => import('./pages/shop/product/product.page').then((m) => m.ProductPage),
  },
  {
    path: 'register',
    title: 'Create Account | Simply',
    data: {
      header: 'none',
      footer: 'none',
      description: 'Create a free Simply account.',
    },
    loadComponent: () => import('./pages/auth/register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'search-results',
    title: 'Search Results | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Search results across Simply pages, projects and articles.',
    },
    loadComponent: () => import('./pages/utility/search-results/search-results.page').then((m) => m.SearchResultsPage),
  },
  {
    path: 'service-details',
    title: 'Service Details | Simply',
    data: {
      header: 'floating',
      footer: 'light',
      description: 'Brand identity and strategy at Simply: research, logo and visual system, guidelines and launch support, with pricing and FAQs.',
    },
    loadComponent: () => import('./pages/services/service-details/service-details.page').then((m) => m.ServiceDetailsPage),
  },
  {
    path: 'services-2',
    title: 'Services 2 | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Our services in detail: strategy, design, development and growth packages, with clear deliverables and timelines for every project.',
    },
    loadComponent: () => import('./pages/services/services-2/services-2.page').then((m) => m.Services2Page),
  },
  {
    path: 'services-3',
    title: 'Services 3 | Simply',
    data: {
      header: 'burger',
      footer: 'big',
      description: 'Explore Simply services by stage, from first workshop to launch and ongoing care, with examples of the results we deliver.',
    },
    loadComponent: () => import('./pages/services/services-3/services-3.page').then((m) => m.Services3Page),
  },
  {
    path: 'services',
    title: 'Services | Simply',
    data: {
      header: 'floating',
      footer: 'light',
      description: 'Brand identity, UI/UX design, web development, digital marketing, mobile apps and content. Everything a growing brand needs, in one studio.',
    },
    loadComponent: () => import('./pages/services/services/services.page').then((m) => m.ServicesPage),
  },
  {
    path: 'shop-full',
    title: 'Shop Full Width | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Browse every product at Simply Store in a full-width grid. Free shipping in Australia on orders over $99.',
    },
    loadComponent: () => import('./pages/shop/shop-full/shop-full.page').then((m) => m.ShopFullPage),
  },
  {
    path: '',
    title: 'Store Home | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Simply Store: everyday goods picked by our studio team. Watches, bags, audio, cameras and home pieces built to last.',
    },
    loadComponent: () => import('./pages/shop/shop-home/shop-home.page').then((m) => m.ShopHomePage),
  },
   {
    path: 'shop-home',
    title: 'Store Home | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Simply Store: everyday goods picked by our studio team. Watches, bags, audio, cameras and home pieces built to last.',
    },
    loadComponent: () => import('./pages/shop/shop-home/shop-home.page').then((m) => m.ShopHomePage),
  },
  {
    path: 'shop-list',
    title: 'Shop List View | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Simply Store products in a list view with descriptions, ratings and quick add to cart.',
    },
    loadComponent: () => import('./pages/shop/shop-list/shop-list.page').then((m) => m.ShopListPage),
  },
  {
    path: 'shop',
    title: 'Shop | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Shop all products at Simply Store. Filter watches, audio, bags, cameras and home goods by price, colour and rating.',
    },
    loadComponent: () => import('./pages/shop/shop/shop.page').then((m) => m.ShopPage),
  },
  {
    path: 'team-2',
    title: 'Team 2 | Simply',
    data: {
      header: 'floating',
      footer: 'light',
      description: 'The Simply team by department: leadership, design, development and growth. Get to know the people you will work with.',
    },
    loadComponent: () => import('./pages/company/team-2/team-2.page').then((m) => m.Team2Page),
  },
  {
    path: 'team-details',
    title: 'Team Member - Sophie Bennett | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Sophie Bennett, Lead Brand Designer at Simply. Her background, skills, recent projects and how to get in touch.',
    },
    loadComponent: () => import('./pages/company/team-details/team-details.page').then((m) => m.TeamDetailsPage),
  },
  {
    path: 'team',
    title: 'Our Team | Simply',
    data: {
      header: 'transparent',
      footer: 'dark',
      description: 'Meet the designers, developers and strategists at Simply. A small team in Melbourne and Sydney that cares about every pixel and line of code.',
    },
    loadComponent: () => import('./pages/company/team/team.page').then((m) => m.TeamPage),
  },
  {
    path: 'terms',
    title: 'Terms & Conditions | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'The terms and conditions for using the Simply website and our services.',
    },
    loadComponent: () => import('./pages/utility/terms/terms.page').then((m) => m.TermsPage),
  },
  {
    path: 'testimonials',
    title: 'Testimonials | Simply',
    data: {
      header: 'topbar',
      footer: 'light',
      description: 'What clients say about working with Simply: reviews from founders, marketers and teams across Australia.',
    },
    loadComponent: () => import('./pages/company/testimonials/testimonials.page').then((m) => m.TestimonialsPage),
  },
  {
    path: 'thank-you',
    title: 'Thank You | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'Thanks for getting in touch with Simply. We will reply within one business day.',
    },
    loadComponent: () => import('./pages/utility/thank-you/thank-you.page').then((m) => m.ThankYouPage),
  },
  {
    path: 'track-order',
    title: 'Track Your Order | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Track your Simply Store order. Enter your order number and email to see the delivery status.',
    },
    loadComponent: () => import('./pages/shop/track-order/track-order.page').then((m) => m.TrackOrderPage),
  },
  {
    path: 'wishlist',
    title: 'Wishlist | Simply',
    data: {
      header: 'shop',
      footer: 'light',
      description: 'Your saved products at Simply Store. Add them to your cart when you are ready.',
    },
    loadComponent: () => import('./pages/shop/wishlist/wishlist.page').then((m) => m.WishlistPage),
  },
  {
    path: 'index',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '**',
    title: 'Page Not Found | Simply',
    data: {
      header: 'floating',
      footer: 'minimal',
      description: 'The page you are looking for does not exist.',
    },
    loadComponent: () => import('./pages/utility/not-found/not-found.page').then((m) => m.NotFoundPage),
  },
];
