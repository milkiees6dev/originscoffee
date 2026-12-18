// Pages uses main / (root). Keep the regular Next.js build portable.
import {execFileSync} from 'node:child_process'
import {cpSync, writeFileSync, rmSync} from 'node:fs'
import {createRequire} from 'node:module'
const require = createRequire(import.meta.url)
execFileSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build', '--webpack'], {
  env: {...process.env, ORIGINS_PAGES: '1'}, stdio: 'inherit'
})
rmSync('_next', {recursive:true, force:true})
cpSync('out/_next', '_next', {recursive:true})
cpSync('out/index.html','index.html')
writeFileSync('.nojekyll','')
