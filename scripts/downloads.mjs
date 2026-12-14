import { mkdirSync, copyFileSync } from 'node:fs'
mkdirSync('downloads',{recursive:true})
copyFileSync('dist/studio/studio.html','downloads/MM-Studio.html')
copyFileSync('dist/Artifact.html','downloads/Field-Notes.html')
