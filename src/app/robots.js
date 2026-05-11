export default function robots() {
  return {
    rules: [
      { userAgent:'*', allow:'/', disallow:['/admin/','/api/admin/','/thank-you/'] }
    ],
    sitemap: 'https://www.doonacademy.in/sitemap.xml',
    host: 'https://www.doonacademy.in',
  };
}
