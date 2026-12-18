const basePath = process.env.ORIGINS_PAGES === '1' ? '/originscoffee' : ''
export default {
  output: 'export',
  basePath,
  env: {NEXT_PUBLIC_PHOTOS: basePath ? basePath + '/public' : ''},
  devIndicators: false,
  images: {unoptimized: true},
}
