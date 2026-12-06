# UI/UX Showcase — казино-игры (Remotion)

1920×1080, 30 fps, 54 с. Сцены: интро → Jackpot (7 экранов, путь игрока, попапы) →
Tik-Tak Wheel (десктоп с вращающимся колесом, мобильные экраны со скроллом) →
Greyhound Racing → стена из всех экранов → финал.

```bash
npm install
npx remotion studio src/index.jsx
npx remotion render src/index.jsx Showcase out/showcase.mp4 --codec=h264 --crf=18
```

Тайминг сцен — массив `plan` в `src/Showcase.jsx`. Чтобы заменить картинки на оригиналы
в высоком разрешении, положите файлы с теми же именами в `public/`.
