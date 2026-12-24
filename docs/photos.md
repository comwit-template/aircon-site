# 사진과 그림 기록

사진과 그림은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 집이나 업체, 사람, 제품이 아닙니다.

## 사진

파일은 `public/site/{장소}-{이름}.webp`이고, `-s`가 붙은 것은 목록에 쓰는 작은 파일(폭 720)입니다. 원본을 `{장소}/{이름}.png`로 두고 `node scripts/photos.mjs <원본 폴더>`를 실행하면 두 크기가 함께 만들어집니다.

- 첫 화면은 같은 자리에서 찍은 두 장이 한 쌍입니다. 두 번째 장은 "앞 사진을 고친 것"이라고 말해야 가구와 벽이 같은 자리에 남고, 바람이 지나갈 때 이어져 보입니다.
- 세척 전후도 같은 방식으로 한 대화에서 만듭니다. 먼지는 보일 만큼만 넣고 혐오스럽게 만들지 않습니다.
- 제조사 이름과 로고, 읽히는 글자가 없는지, 손 모양이 자연스러운지 열어 보고 확인합니다.

## 에어컨 그림

파일은 `public/site/units/{종류}.webp`(배경 없음)입니다. 자홍색 배경으로 만든 뒤 `node scripts/cutout.mjs <그림.png> <이름> 900`을 실행하면 배경이 빠집니다.

- 벽걸이, 스탠드, 창문형은 정면에서, 천장형은 방에 서서 앞쪽 천장을 올려다본 모습이어야 방 사진에 자연스럽게 달립니다.
- 종류를 더하려면 그림을 만들고 `src/lib/sample-site/content.ts`의 `units.items`에 자리, 폭, 시간을 적습니다. 연결한 뒤에는 관리자의 에어컨과 시간에서 넣습니다.
- 빈 방 사진은 천장이 위쪽 4분의 1, 바닥이 아래쪽 5분의 1쯤이어야 합니다. 비율이 다르면 `src/services/app/page/home/room.module.css`의 세 줄 높이도 바꿉니다.
- 빈 방 두 장은 조금 밝게, 창문 유리는 조금 옅게, 볕 든 거실은 조금 희게 색을 보정했습니다.

## 첫 화면 거실 (`hero`)

**넓은 화면, 바람 불기 전**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE, as wide as possible (3:2 or 16:10), eye-level straight-on view of a calm spacious living room. The room: smooth matte white wall with a very faint cool blue tint, pale oak floor, a low off-white linen sofa with one pale-blue cushion, a small round oak side table with a glass of iced barley tea, a slender green olive tree in a white pot, a large window on the RIGHT side with floor-length sheer white curtains and bright summer sky glow behind them. The wall-mounted air conditioner hangs in the upper LEFT part of the wall: its left edge at about 9 percent of the image width, its right edge at about 38 percent, its top about 14 percent down from the top edge. The large middle and left area of the wall under it is completely EMPTY plain wall (no picture, no shelf, no lamp). The sofa sits low along the very bottom left to centre, only its backrest and seat visible in the lowest quarter of the picture; the window and curtains occupy the right third. The split-type wall-mounted air conditioner is a plain glossy white rounded horizontal unit, switched OFF, its louver flap fully CLOSED. The sheer curtains hang perfectly straight and still. No people.

**넓은 화면, 바람이 지나간 뒤**

> Edit of the previous photo: EXACT same camera position, lens, framing, light and furniture so the two photos line up perfectly when overlaid. Only two things change: the air conditioner is now ON with its long bottom louver flap swung OPEN showing the slim dark air outlet, and the sheer curtains billow and float generously into the room from right to left on a fresh breeze, with olive leaves slightly swaying. Everything else stays at identical pixel positions. No visible drawn wind lines. No people.

**휴대폰, 바람 불기 전**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. PORTRAIT 2:3 phone-shaped photo of the SAME living room, sofa, tree, curtains and air conditioner as before. The air conditioner is centred horizontally near the top: about 70 percent of the image width, its top about 13 percent down from the top edge. Below it a large completely EMPTY plain wall area down to 60 percent of the height. In the lowest 38 percent: the sofa on the left with the pale-blue cushion, the side table and olive tree, and the window with sheer curtains on the right side running from the upper part to the floor, taking the right 28 percent. The split-type wall-mounted air conditioner is a plain glossy white rounded horizontal unit, switched OFF, its louver flap fully CLOSED. The sheer curtains hang perfectly straight and still. No people.

**휴대폰, 바람이 지나간 뒤**

> Edit of the portrait photo with the closed louver (the immediately previous one): EXACT same camera position, lens, framing, light and furniture so the two photos line up perfectly when overlaid. Only two things change: the air conditioner is now ON with its long bottom louver flap swung OPEN showing the slim dark air outlet, and the sheer curtains billow and float generously into the room from right to left on a fresh breeze, with olive leaves slightly swaying. Everything else stays at identical pixel positions. No visible drawn wind lines. No people.

**전화 띠**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 3:2. The SAME living room and sofa seen closer, late afternoon: an adult Korean woman in her thirties in a white cotton T-shirt and light trousers lies relaxed on the off-white sofa reading a plain blank-covered book, face turned to the book in soft profile, natural hands; the sheer curtains float behind her on a gentle breeze; the bright wall fills the left third and stays empty.

## 고르기의 빈 방 (`room`)

**넓은 화면**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 16:10. A completely EMPTY room photographed straight-on in exact one-point perspective, camera at chest height, perfectly symmetrical: white ceiling plane fills the top 27 percent of the picture, one flat blank back wall with a very pale sky-blue tint fills the middle, pale oak floor fills the bottom 20 percent, slim white baseboard. Side walls barely visible at the left and right edges. No window, no door, no furniture, no lamp, no socket, no air conditioner, no people. Soft daylight comes from the left outside the frame with a gentle gradient.

**휴대폰**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. PORTRAIT 2:3. The SAME completely EMPTY room, straight-on exact one-point perspective, symmetrical: white ceiling plane fills the top 24 percent, blank very pale sky-blue back wall fills the middle, pale oak floor fills the bottom 14 percent, slim white baseboard. No window, door, furniture, lamp, socket, air conditioner or people.

## 에어컨 그림 (`units`)

**벽걸이**

> Studio product photograph on ONE perfectly flat uniform pure magenta (#FF00FF) background filling the whole frame, with NO floor, NO cast shadow, NO reflection, NO gradient, and no magenta tint on the object. Exactly one object, fully visible, centred, large in frame with an empty margin all around. Clean matte-white plastic with crisp soft-grey shading so the edges read clearly, soft even daylight from the upper left. Plain unbranded Korean household air conditioner. No text, numbers, logos, stickers, cables or pipes. A split-type WALL-mounted air conditioner, wide horizontal rounded white body seen exactly from the front, louver flap at the bottom open, showing the slim dark outlet. Landscape image.

**스탠드**

> Studio product photograph on ONE perfectly flat uniform pure magenta (#FF00FF) background filling the whole frame, with NO floor, NO cast shadow, NO reflection, NO gradient, and no magenta tint on the object. Exactly one object, fully visible, centred, large in frame with an empty margin all around. Clean matte-white plastic with crisp soft-grey shading so the edges read clearly, soft even daylight from the upper left. Plain unbranded Korean household air conditioner. No text, numbers, logos, stickers, cables or pipes. A tall slim FLOOR-STANDING air conditioner tower seen exactly from the front, white, about four times taller than wide, with one tall vertical fabric-like fine-mesh grille and one round air outlet near the top, standing on a small flat base. Portrait image.

**천장 1방향**

> Studio product photograph on ONE perfectly flat uniform pure magenta (#FF00FF) background filling the whole frame, with NO floor, NO cast shadow, NO reflection, NO gradient, and no magenta tint on the object. Exactly one object, fully visible, centred, large in frame with an empty margin all around. Clean matte-white plastic with crisp soft-grey shading so the edges read clearly, soft even daylight from the upper left. Plain unbranded Korean household air conditioner. No text, numbers, logos, stickers, cables or pipes. A 1-way CEILING cassette air conditioner as you see it when standing in a room and looking at the ceiling ahead: only the flat white panel from below, in symmetrical one-point perspective, so it appears as a wide low trapezoid whose NEAR edge (lower edge in the picture... the edge closer to the viewer is at the TOP of the picture) is wider: top edge longer, bottom edge shorter. A long narrow louver runs along the lower edge and a slim intake grille beside it. Very wide and low. Landscape image.

**천장 4방향**

> Studio product photograph on ONE perfectly flat uniform pure magenta (#FF00FF) background filling the whole frame, with NO floor, NO cast shadow, NO reflection, NO gradient, and no magenta tint on the object. Exactly one object, fully visible, centred, large in frame with an empty margin all around. Clean matte-white plastic with crisp soft-grey shading so the edges read clearly, soft even daylight from the upper left. Plain unbranded Korean household air conditioner. No text, numbers, logos, stickers, cables or pipes. A 4-way CEILING cassette air conditioner as you see it when standing in a room and looking at the ceiling ahead: only the flat square white panel from below, in symmetrical one-point perspective, appearing as a trapezoid with the top edge longer and the bottom edge shorter, about twice as wide as tall. A square fine intake grille in the centre and four long louvers, one along each side, slightly open. Landscape image.

**창문형**

> Studio product photograph on ONE perfectly flat uniform pure magenta (#FF00FF) background filling the whole frame, with NO floor, NO cast shadow, NO reflection, NO gradient, and no magenta tint on the object. Exactly one object, fully visible, centred, large in frame with an empty margin all around. Clean matte-white plastic with crisp soft-grey shading so the edges read clearly, soft even daylight from the upper left. Plain unbranded Korean household air conditioner. No text, numbers, logos, stickers, cables or pipes. A WINDOW-type vertical air conditioner installed in its own window, seen exactly from the front: one white-framed sliding window, a tall slim white vertical air-conditioner unit fitted into the left part of the frame from top to bottom with a vertical outlet grille, and the remaining window panes showing solid opaque pale sky-blue glass (NOT transparent, no magenta through it). The window is slightly taller than wide. Portrait image.

## 거실 벽걸이 (`living-wall`)

**세척 전**

> Landscape 4:3 photo. Honest work-record photograph taken by a Korean air-conditioner cleaning technician: eye-level or slightly from below, handheld, clear natural daylight, deep focus, true clean colors, no cinematic grading. The air conditioner is plain and unbranded. No readable text, letters, numbers, logos or watermarks. A wall-mounted split air conditioner in a Korean apartment living room with its front cover and filters REMOVED, camera close and straight-on, the open unit filling about 75 percent of the width: aluminium evaporator fins across the top and the long cylindrical blower fan behind the outlet at the bottom. The inside is visibly dusty: a felt-like layer of light grey household dust on the aluminium fins, dull grey film and a few small dark specks along the blower fan and air outlet. Clearly in need of cleaning but ordinary and NOT disgusting: no slime, no insects, no thick black mould. No people.

**세척 중**

> Same unit and same room as the 'before' photo, same camera direction. A clear plastic catch bag is hung around the unit like a funnel to collect water; a hand holds a slim spray wand and sprays a fan of clean water over the fins. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face.

**세척 후**

> Edit of the first photo of this same unit (the 'before' photo): EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid; the wall, ceiling, room and housing stay at the same pixel positions, and the cover is still removed. Only the dirt is gone: the aluminium fins are bright clean silver and evenly spaced, the blower fan and air outlet are clean, plastic parts are washed white, a few tiny water beads remain. Honest result, not a brand-new product render. No people.

## 거실 스탠드 (`family-stand`)

**세척 전**

> Landscape 4:3 photo. Honest work-record photograph taken by a Korean air-conditioner cleaning technician: eye-level or slightly from below, handheld, clear natural daylight, deep focus, true clean colors, no cinematic grading. The air conditioner is plain and unbranded. No readable text, letters, numbers, logos or watermarks. A tall white floor-standing air conditioner in the corner of a Korean family living room with its front panel taken off, seen from the front, the unit in the centre from top to bottom: a tall aluminium evaporator coil in the upper half and a large round white blower wheel in the lower half. The inside is visibly dusty: a felt-like layer of light grey household dust on the aluminium fins, dull grey film and a few small dark specks along the blower fan and air outlet. Clearly in need of cleaning but ordinary and NOT disgusting: no slime, no insects, no thick black mould. No people.

**세척 중**

> Same unit and same room as the 'before' photo, same camera direction. Clear plastic sheeting is taped on the floor and wall around the base; two hands hold a soft brush and spray bottle working on the coil with a little white foam. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face.

**세척 후**

> Edit of the first photo of this same unit (the 'before' photo): EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid; the wall, ceiling, room and housing stay at the same pixel positions, and the cover is still removed. Only the dirt is gone: the aluminium fins are bright clean silver and evenly spaced, the blower fan and air outlet are clean, plastic parts are washed white, a few tiny water beads remain. Honest result, not a brand-new product render. No people.

## 카페 천장형 (`cafe-four`)

**세척 전**

> Landscape 4:3 photo. Honest work-record photograph taken by a Korean air-conditioner cleaning technician: eye-level or slightly from below, handheld, clear natural daylight, deep focus, true clean colors, no cinematic grading. The air conditioner is plain and unbranded. No readable text, letters, numbers, logos or watermarks. Looking up at a square 4-way ceiling cassette air conditioner in a small bright cafe with a white ceiling, its square grille and filter removed so the round turbo fan in the centre and the square ring of aluminium fins around it are visible, unit filling about 70 percent of the frame. The inside is visibly dusty: a felt-like layer of light grey household dust on the aluminium fins, dull grey film and a few small dark specks along the blower fan and air outlet. Clearly in need of cleaning but ordinary and NOT disgusting: no slime, no insects, no thick black mould. No people.

**세척 중**

> Same unit and same room as the 'before' photo, same camera direction. A large clear plastic catch cover hangs under the ceiling unit like an upside-down umbrella with a drain hose going down to a bucket; an aluminium stepladder, the cafe counter below is covered with clear plastic sheeting; two hands reach up with a spray wand. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face.

**세척 후**

> Edit of the first photo of this same unit (the 'before' photo): EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid; the wall, ceiling, room and housing stay at the same pixel positions, and the cover is still removed. Only the dirt is gone: the aluminium fins are bright clean silver and evenly spaced, the blower fan and air outlet are clean, plastic parts are washed white, a few tiny water beads remain. Honest result, not a brand-new product render. No people.

## 침실 천장형 (`bedroom-one`)

**세척 전**

> Landscape 4:3 photo. Honest work-record photograph taken by a Korean air-conditioner cleaning technician: eye-level or slightly from below, handheld, clear natural daylight, deep focus, true clean colors, no cinematic grading. The air conditioner is plain and unbranded. No readable text, letters, numbers, logos or watermarks. Looking up at a long narrow 1-way ceiling cassette air conditioner in a small apartment bedroom with white ceiling and pale wallpaper, its long panel removed so the slim aluminium coil and long narrow cylindrical fan are visible, unit filling about 75 percent of the width. The inside is visibly dusty: a felt-like layer of light grey household dust on the aluminium fins, dull grey film and a few small dark specks along the blower fan and air outlet. Clearly in need of cleaning but ordinary and NOT disgusting: no slime, no insects, no thick black mould. No people.

**세척 중**

> Same unit and same room as the 'before' photo, same camera direction. Clear plastic sheeting hangs from the ceiling around the unit and covers the bed below; one hand holds a slim spray wand, the other steadies the plastic. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face.

**세척 후**

> Edit of the first photo of this same unit (the 'before' photo): EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid; the wall, ceiling, room and housing stay at the same pixel positions, and the cover is still removed. Only the dirt is gone: the aluminium fins are bright clean silver and evenly spaced, the blower fan and air outlet are clean, plastic parts are washed white, a few tiny water beads remain. Honest result, not a brand-new product render. No people.

## 원룸 창문형 (`studio-window`)

**세척 전**

> Landscape 4:3 photo. Honest work-record photograph taken by a Korean air-conditioner cleaning technician: eye-level or slightly from below, handheld, clear natural daylight, deep focus, true clean colors, no cinematic grading. The air conditioner is plain and unbranded. No readable text, letters, numbers, logos or watermarks. A tall slim vertical window-type air conditioner installed in the window of a small Korean studio apartment, its front panel taken off, seen from the front and close: narrow vertical aluminium fins and a tall narrow cylindrical fan. Bright window beside it. The inside is visibly dusty: a felt-like layer of light grey household dust on the aluminium fins, dull grey film and a few small dark specks along the blower fan and air outlet. Clearly in need of cleaning but ordinary and NOT disgusting: no slime, no insects, no thick black mould. No people.

**세척 중**

> Same unit and same room as the 'before' photo, same camera direction. Clear plastic sheeting covers the desk and window sill under it; two hands lift out a long narrow dusty plastic fan cover. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face.

**세척 후**

> Edit of the first photo of this same unit (the 'before' photo): EXACT same camera position, lens, framing and perspective so the two photos line up when overlaid; the wall, ceiling, room and housing stay at the same pixel positions, and the cover is still removed. Only the dirt is gone: the aluminium fins are bright clean silver and evenly spaced, the blower fan and air outlet are clean, plastic parts are washed white, a few tiny water beads remain. Honest result, not a brand-new product render. No people.

## 공부방 천장형 (`office-four`)

**세척 전**

> Landscape 4:3 photo. Honest work-record photograph taken by a Korean air-conditioner cleaning technician: eye-level or slightly from below, handheld, clear natural daylight, deep focus, true clean colors, no cinematic grading. The air conditioner is plain and unbranded. No readable text, letters, numbers, logos or watermarks. A small bright Korean study-room classroom with white desks, seen while looking slightly up: one 4-way ceiling cassette air conditioner with its square panel still on; the white intake grille and four louvers are coated with grey dust and there is a faint grey ring of dust on the ceiling tiles next to the outlets. Unit fills about 55 percent of the width. Ordinary, not disgusting. No people.

**세척 중**

> Same unit and same room as the 'before' photo, same camera direction. The square panel has been taken down and lies on clear plastic sheeting spread over the desks; two hands wash its fine grille with a soft brush and white foam. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face.

**세척 후**

> Edit of the 'before' photo of this classroom: EXACT same camera position, framing and perspective. The panel is back on and now clean bright white, louvers clean, and the dust ring on the ceiling tiles is wiped away. No people.

## 세척 과정 (`steps`)

**덮어 두기**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 4:3. Before the work begins: a living room carefully protected, clear plastic sheeting neatly draped over an off-white sofa and taped along the pale oak floor under a white wall-mounted air conditioner, a small aluminium stepladder and a tidy open tool bag standing on the sheeting. Bright window at the right. No people.

**분해**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 4:3, close view. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face. Two hands lift the glossy white front cover off a wall-mounted air conditioner, revealing the filter behind it.

**세척**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 4:3, close view. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face. One hand sprays fine white cleaning foam from a plain unlabelled white bottle over the aluminium fins of an opened wall-mounted air conditioner; foam slides down the fins; a clear plastic catch bag hangs around the unit.

**헹굼**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 4:3, close view. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face. One hand rinses the aluminium fins of an opened wall-mounted air conditioner with a slim wand giving a gentle fan of clear water; sparkling droplets in the daylight; the clear plastic funnel bag below leads the water into a hose.

**조립**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 4:3, close view. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face. One hand presses the clean white front cover back onto a wall-mounted air conditioner while the other tightens a small screw with a screwdriver.

**확인**

> Photorealistic interior photograph, natural Korean home, soft late-summer afternoon daylight, airy high-key exposure, palette of clean white, very pale sky blue and pale oak, true-to-life colors, real material texture. Every appliance is plain and completely unbranded. No readable text, letters, numbers, logos, stickers or watermarks anywhere. LANDSCAPE 4:3. Only the hands and forearms of one adult Korean technician are visible: thin light-blue nitrile gloves, plain white short-sleeve work shirt, natural correct hands with five fingers. No face. An open palm is held just below the open louver of a running clean white wall-mounted air conditioner to feel the air, and the sheer white curtain beside it floats on the breeze.

## 첫 화면에 볕 넣기 (`hero`)

위에서 만든 첫 화면 네 장을 다시 붙여 일요일 오후의 볕을 넣은 것이 지금 쓰는 사진입니다.

**넓은 화면, 바람 불기 전**

> LANDSCAPE, same size as the first attached photo. This is an edit of the attached photo: keep EXACTLY the same camera position, framing, crop, aspect ratio and pixel positions of the air conditioner, sofa, cushion, table, glass, olive tree, pot, window and curtains. The upper-left area of the wall right below the air conditioner stays plain, evenly lit and very light so that dark text can sit on it. No people, no text, no logos. (first attached photo: louver CLOSED, curtains hanging still.) It is now a slow, sunny late Sunday afternoon. Clear warm natural sunlight streams in from the big window on the right: soft-edged window-pane shaped patches of pale golden light and delicate olive-leaf and curtain-fold shadows fall diagonally across the lower and right half of the white wall, over the sofa seat and cushion and onto the oak floor. The sheer curtains glow with backlight. The whole room feels bright, clean, calm and warm-white (no longer cold blue-grey), like an editorial interiors magazine photograph; gentle contrast, true whites, no orange cast, no lens flare, no haze.

**넓은 화면, 바람이 지나간 뒤**

> LANDSCAPE. This is an edit of the attached photo: keep EXACTLY the same camera position, framing, crop, aspect ratio and pixel positions of the air conditioner, sofa, cushion, table, glass, olive tree, pot, window and curtains. The upper-left area of the wall right below the air conditioner stays plain, evenly lit and very light so that dark text can sit on it. No people, no text, no logos. Use identical sunlight, shadows and color as the first new image of this pair, so the two photos line up perfectly when overlaid. Only two things differ from it: the air conditioner louver flap is swung OPEN with the slim dark outlet visible, and the sheer curtains billow generously into the room exactly as in the second attached photo.

**휴대폰, 바람 불기 전**

> PORTRAIT, same size as the first attached photo. This is an edit of the attached photo: keep EXACTLY the same camera position, framing, crop, aspect ratio and pixel positions of the air conditioner, sofa, cushion, table, glass, olive tree, pot, window and curtains. The upper-left area of the wall right below the air conditioner stays plain, evenly lit and very light so that dark text can sit on it. No people, no text, no logos. (first attached photo: louver CLOSED, curtains hanging still.) It is now a slow, sunny late Sunday afternoon. Clear warm natural sunlight streams in from the big window on the right: soft-edged window-pane shaped patches of pale golden light and delicate olive-leaf and curtain-fold shadows fall diagonally across the lower and right half of the white wall, over the sofa seat and cushion and onto the oak floor. The sheer curtains glow with backlight. The whole room feels bright, clean, calm and warm-white (no longer cold blue-grey), like an editorial interiors magazine photograph; gentle contrast, true whites, no orange cast, no lens flare, no haze.

**휴대폰, 바람이 지나간 뒤**

> PORTRAIT. This is an edit of the attached photo: keep EXACTLY the same camera position, framing, crop, aspect ratio and pixel positions of the air conditioner, sofa, cushion, table, glass, olive tree, pot, window and curtains. The upper-left area of the wall right below the air conditioner stays plain, evenly lit and very light so that dark text can sit on it. No people, no text, no logos. Use identical sunlight, shadows and color as the first new image of this pair, so the two photos line up perfectly when overlaid. Only two things differ from it: the air conditioner louver flap is swung OPEN with the slim dark outlet visible, and the sheer curtains billow generously into the room exactly as in the second attached photo.
