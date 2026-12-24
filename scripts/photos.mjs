// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진과 목록용 작은 사진(폭 720, `-s`).
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {장소}/{before,during,after}.png
// 첫 화면(hero)과 고르기의 방(room)은 비율이 다르다. 에어컨 그림은 scripts/cutout.mjs 로 만든다.
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
const sizeOf = (name) =>
  name.includes('-wide') ? [1586, 992, 86]
    : name.includes('-tall') ? [1024, 1536, 84]
      : name === 'hero-rest' ? [1536, 1024, 82]
        : [1448, 1086, 80]
mkdirSync('public/site', { recursive: true })
const places = readdirSync(source, { withFileTypes: true }).filter(
  (entry) => entry.isDirectory() && entry.name !== 'units',
)
await Promise.all(
  places.flatMap(({ name: place }) =>
    readdirSync(join(source, place))
      .filter((file) => /\.(png|jpe?g|webp)$/.test(file) && !file.startsWith('ref'))
      .map(async (file) => {
        // 파일 이름이 장소로 시작하면 되풀이하지 않는다: room/room-wide.png → room-wide
        const { name } = parse(file)
        const id = name.startsWith(place) ? name : `${place}-${name}`
        const [width, height, quality] = sizeOf(id)
        const photo = sharp(join(source, place, file)).rotate().resize(width, height, { fit: 'cover' })
        await photo.clone().webp({ quality }).toFile(`public/site/${id}.webp`)
        // 자른 뒤에 줄여야 두 크기의 비율이 같다.
        await sharp(await photo.clone().png().toBuffer())
          .resize(720)
          .webp({ quality: 76 })
          .toFile(`public/site/${id}-s.webp`)
        console.log(id)
      }),
  ),
)
