# Images and video

Use a visual when it explains a detail, shows a sequence or helps identify a subject. Put the key message in text. Keep a decorative banner off task screens.

## Local editor

Choose Image or Video in Create page. Select a PNG, JPEG, WebP, GIF, MP4 or WebM file. Add meaningful alt text or a transcript. The editor accepts up to 25 MiB per attachment and embeds its bytes. The HTML grows by roughly a third of the original media size in addition to the file itself. Prefer a few short clips. Every recipient of the HTML gets a copy of the attached media. Use only content you have permission to distribute.

## Source projects

Store files beside the project in projects/your-id/assets/. Use imports so the build includes them. The sample uses WebP and a six-second silent H.264 MP4. For speech, provide a transcript and a WebVTT caption track.

```js
import image from './assets/overview.webp'
import video from './assets/demo.mp4'
import poster from './assets/poster.webp'
import captions from './assets/english.vtt?inline'

const blocks = [
  {type:'image',src:image,alt:'Three route choices converge at the east entrance.',caption:'East entrance'},
  {type:'video',src:video,poster,title:'Selecting a route',captions,lang:'en',language:'English',transcript:'Enter the route name and choose the first result.'}
]
```

For the media view, set image, alt, video, mediaTitle, poster, transcript and optional captions directly on the project. The local editor supports transcripts. Use the coded video block for a separate timed caption track.

Use a poster for quick recognition. Keep native controls and avoid autoplay. Check play, seek, pause and captions with the network disconnected. Do not rely on the filename to describe the media. Use a short visible caption for context. Prefer compressed WebP for photos and simple original SVG for diagrams. Media that is too large for an embedded export needs compression or a separately hosted version. A remote link is not offline media.
