Конспект с Expo
Структура и организация процессов
Этапы жизненного цикла: Вся документация разделена по шагам работы над приложением. Раздел Develop содержит инструменты для написания кода и навигации, Review отвечает за совместное тестирование, Deploy описывает публикацию в магазины, а Monitor отслеживает работу сервисов в продакшене.

Формат для ИИ-агентов: Текст страниц адаптирован для чтения языковыми моделями (LLM). Если добавить расширение .md к любому URL-адресу документации, она откроется в виде чистого Markdown-файла.

Возможности платформы и SDK
Универсальный код: Разработчик пишет один проект на JavaScript/TypeScript, который работает на Android, iOS и в веб-браузерах.

Файловый роутинг: Модуль Expo Router строит навигацию между экранами приложения автоматически на основе структуры папок и файлов проекта.

Компоненты SDK: Платформа предоставляет встроенные модули для доступа к функциям устройств. В качестве примеров в документации выделены модули Image (изображения), Camera (камера) и Notifications (уведомления).

Тестирование без установки: Инструмент Expo Snack позволяет запускать и проверять код приложения прямо в браузере без настройки локального окружения.

Интеграция с искусственным интеллектом (AI)
Инструменты для агентов: В документацию добавлен отдельный блок по работе с ИИ. Он содержит руководства по Expo Skills, MCP Server, готовые наборы инструментов (Agent toolkits) и разделы для интеграции с LLM.

Примеры реализации: На сайте представлены готовые проекты для изучения, среди которых есть пример интеграции API Routes + OpenAI.

Консольные команды и автоматизация (CLI)
npx create-expo-app@latest — Команда для создания и инициализации нового чистого проекта.

npx testflight — Эксклюзивная команда для iOS, которая загружает готовую сборку приложения на платформу TestFlight.

npx eas-cli deploy — Инструмент для развертывания и публикации веб-версии вашего приложения.

Сервис EAS Workflows: Используется для настройки автоматического CI/CD цикла, позволяя собирать и выпускать релизы напрямую через GitHub.

Конспект Expo Get Started
1. Create a project
Expo — это фреймворк для React Native: он упрощает разработку приложений под Android и iOS, предоставляя файловый роутинг, библиотеку нативных модулей и сервисы Expo на каждом этапе работы над проектом. Платформа открыта, исходники и сообщество — на GitHub и в Discord.

Требования: Node.js версии LTS. Поддерживаются macOS, Windows (PowerShell или WSL 2) и Linux.

Создание проекта:

```bash
npx create-expo-app@latest --template default@sdk-58 
```
Важно про версии: в переходный период команда без флага --template создаёт проект на SDK 57. Если вы тестируете приложение через Expo Go на физическом устройстве — используйте SDK 57 (команда без флага). Для остальных случаев указывайте шаблон SDK 58 явно.

Старт с готового примера: вместо пустого проекта можно взять демонстрационное приложение (Expo Router, виджеты, камера и другое):

```bash
npx create-expo-app@latest --example              # интерактивный выбор из списка
npx create-expo-app@latest --example with-widgets # запуск примера по имени
```
Интеграция ИИ-агентов: новый проект содержит файл AGENTS.md с контекстом для агентов. Для Claude Code и Codex есть официальный плагин Expo — он одной командой устанавливает Expo Skills и подключает MCP-сервер:

```bash
claude plugin install expo@claude-plugins-official
```
2. Set up your environment
Настройка окружения сводится к двум выборам.

Где запускать приложение:

Вариант	Описание
Физическое устройство	Рекомендуемый способ: вы видите ровно то, что увидит пользователь
Android Emulator / iOS Simulator	Быстрее для итераций; iOS Simulator доступен только на macOS
Как запускать:

Вариант	Для чего подходит	Ограничения
Expo Go	«Песочница» для быстрого знакомства с Expo	Ограничен по возможностям, не подходит для продакшена
Development build	Своя сборка приложения с дев-инструментами Expo	Поддерживает кастомные нативные модули, вариант для реальных проектов
Для старта с Android достаточно установить Expo Go из Google Play.

3. Start developing
Шаг 1 — запуск дев-сервера:

```bash
npx expo start
```
Шаг 2 — открыть приложение: отсканируйте QR-код из терминала через Expo Go на телефоне либо нажмите A (Android Emulator) или I (iOS Simulator) прямо в терминале.

Нюанс для iOS: Expo Go на физическом iPhone откроет проект, только если Expo CLI и Expo Go залогинены в один и тот же аккаунт Expo (npx expo login на компьютере).

Шаг 3 — первое изменение: откройте файл src/app/index.tsx, поменяйте текст (например, «Welcome to Expo» на «Hello World!») и сохраните. Благодаря Fast Refresh приложение перезагрузится автоматически при каждом изменении файлов.

Типичные проблемы запуска:

компьютер и телефон должны быть в одной Wi-Fi-сети;
если сеть общественная и соединение не проходит — запустите сервер с флагом --tunnel (npx expo start --tunnel). Перезагрузки при этом заметно медленнее, поэтому tunnel — запасной вариант.
Структура дефолтного проекта: src/app — навигация на основе файлов, src/components — компоненты, src/constants и src/hooks — константы и хуки, assets — статика, app.json — манифест, package.json — зависимости. Из коробки шаблон даёт файловый роутинг, поддержку Android/iOS/web, светлую и тёмную темы, анимации и две вкладки.

4. Next steps
Сброс проекта — убрать демо-код и начать с чистого листа:

```bash
npm run reset-project
```
Команда спросит, перенести существующие каталоги src и scripts в папку example или удалить их, после чего создаст новый src/app с минимальными index.tsx и _layout.tsx.

Дальнейший путь по документации: раздел Develop (UI, тесты, нативные модули) → Review (совместное тестирование) → Deploy (сборка и публикация в сторах). Для пошагового прохождения с нуля существует отдельный туториал — он разобран во второй части конспекта ниже.

5. Tools for development
Expo CLI — устанавливается автоматически вместе с пакетом expo. Развёртывание, компиляция и запуск приложения:

Команда	Назначение
```bash
npx expo start	Запуск дев-сервера
npx expo prebuild	Генерация нативных каталогов android/ios
npx expo run:android / run:ios	Локальная компиляция нативного приложения
npx expo install	Установка библиотек с учётом совместимости версий (с флагом --fix — обновление)
npx expo lint	Настройка и запуск ESLint
```
EAS CLI — устанавливается глобально (npm install --global eas-cli). Нужен для входа в аккаунт Expo и работы с сервисами: облачная сборка (EAS Build), публикация в сторах (EAS Submit), OTA-обновления, управление креденшелами.

Expo Doctor (npx expo-doctor) — диагностика проекта: проверяет конфиги app.json и package.json, совместимость зависимостей, синхронизацию нативных каталогов и выводит описание проблем с советами по исправлению.

Orbit — десктоп-приложение (macOS/Windows/Linux) для установки и запуска сборок и OTA-обновлений на устройствах и эмуляторах, а также локальных файлов .apk и .app.

Expo Tools для VS Code — расширение с автодополнением для app.json, eas.json и конфигов модулей, со встроенным дебаггером (брейкпоинты, инспекция переменных).

Snack — среда разработки в браузере: правите код и сразу видите результат на выбранной платформе, ничего не устанавливая.

React Native directory — поисковая база библиотек: если нужной библиотеки нет в Expo SDK, совместимую можно найти там.

6. Navigation
Ядро React Native не включает навигацию — выбор делается между двумя библиотеками: React Navigation (компонентный подход, навигаторы описываются в коде) и Expo Router (рекомендуется для Expo-проектов, входит в дефолтный шаблон).

Expo Router — файловый роутинг. Файл внутри каталога src/app автоматически становится маршрутом, а URL совпадает с путём файла. Ключевые правила:

Все экраны — файлы в src/app с default export (кроме специальных _layout-файлов).
У каждого экрана есть URL: на вебе это адресная строка, на мобильных платформах — deep link (универсальное линкование работает «из коробки»).
Первый index.tsx — стартовый экран приложения.
Корневой _layout.tsx заменяет классический App.jsx: здесь инициализируются шрифты, провайдеры тем, splash-экран.
Группы маршрутов — каталоги в круглых скобках, например (tabs): они организуют навигацию, но не добавляют сегмент в URL.
Не-навигационные компоненты хранятся вне src/app (обычно в src/components).
Плюсы Expo Router: нативная навигация поверх React Native Screens, автоматические deep links, offline-first с автообновлениями, lazy-загрузка маршрутов, статический рендеринг для веба и типизированные роуты.

Навигация в коде: по умолчанию используется стековый навигатор. Хук useRouter() даёт методы router.navigate(), router.push(), router.back() и router.replace(), а декларативный компонент <Link href="/about"> работает как ссылку (для не-текстовых детей — проп asChild). Параметры маршрута читаются через useLocalSearchParams. Макеты экранов задаются компонентами Stack, Tabs (в новых версиях — NativeTabs с нативным таб-баром) и Drawer.

Конспект Expo tutorial
1. Инициализация и настройка окружения (Introduction & Create your first app)
Шаг 1. Создание проекта и развертывание Expo SDK

Для развертывания базового шаблона на TypeScript и установки всех необходимых нативных модулей выполните в терминале следующие команды:

```bash
npx create-expo-app@latest StickerSmash --template blank-typescript
cd StickerSmash
```
Установка зависимостей Expo SDK для работы с медиа, жестами и графикой:

```bash
npx expo install expo-image-picker react-native-gesture-handler react-native-reanimated react-native-view-shot expo-media-library expo-status-bar
```
Шаг 2. Запуск локального сервера

```bash
npx expo start
```

Перенесите разработку на физическое устройство: отсканируйте появившийся QR-код через мобильное приложение Expo Go.

2. Архитектура файловой навигации (Add navigation)
Вся маршрутизация приложения строится на структуре каталогов внутри папки src/app/.

Корневой файл компоновки (src/app/_layout.tsx)

Инициализирует контекст обработки жестов, настраивает глобальный статус-бар (Configure status bar) и стек экранов.

``` tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// ... остальной код ...
```
export default function RootLayout() {
  return (
    <GestureHandlerRootView>
      {/* ... */}
    </GestureHandlerRootView>
  );
}
```

Компоновка нижнего меню (src/app/(tabs)/_layout.tsx)

Управляет переключением между вкладками при помощи встроенного компонента Tabs.

``` tsx
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

// ... остальной код ...

export default function TabLayout() {
  return (
    <Tabs>
      {/* ... */}
    </Tabs>
  );
}
```

3. Кастомные компоненты интерфейса (Create a modal)
Универсальный компонент кнопки (src/components/Button.tsx)

Параметр (Prop)	Тип данных	Описание и поведение
``` bash
label	string	Текст, отображаемый внутри кнопки
theme	'primary' | undefined	Если выбран primary — кнопка становится белой с желтой рамкой
onPress	() => void	Функция-обработчик, срабатывающая при тапе по кнопке
tsx
import { StyleSheet, View, Pressable, Text } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

// ... остальной код ...

const styles = StyleSheet.create({
  buttonIcon: { paddingRight: 8 },
  buttonLabel: { color: '#fff', fontSize: 16 },
});
```

Модальное окно выбора стикеров (src/components/EmojiPicker.tsx)

```tsx
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// ... остальной код ...

const styles = StyleSheet.create({
  titleContainer: { height: '16%', backgroundColor: '#464c55', borderTopLeftRadius: 18, borderTopRightRadius: 18, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: '#fff', fontSize: 16 },
});
```

4. Интеграция жестов и анимации (Add gestures)
Поддерживаемые типы жестов в EmojiSticker.tsx

Жест	API	Поведение
Двойной тап	Gesture.Tap().numberOfTaps(2)	Увеличивает размер стикера в 2 раза или возвращает к исходному
Перетаскивание (Pan)	Gesture.Pan()	Свободно перемещает стикер по координатной сетке X и Y
```tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

// ... остальной код ...

// внутри компонента:
<GestureDetector gesture={composedGesture}>
  {/* ... */}
</GestureDetector>
```

5. Сборка экрана, галерея и скриншоты (Build a screen, Use an image picker, Take a screenshot & Handle platform differences)
Файл src/app/(tabs)/index.tsx связывает интерфейс, логику expo-image-picker и сохранение готового коллажа через react-native-view-shot. С помощью свойства Platform.OS распределяется логика работы приложения в зависимости от платформы запуска:

Платформа	Поведение
iOS / Android	Запрашивается доступ, делается снимок экрана через captureRef и файл записывается в нативную галерею устройства
Web (Браузер)	Выводится предупреждение (нативный доступ к галереям мобильных ОС из браузера закрыт из соображений безопасности)
```tsx
import { useState, useRef } from 'react';
import { View, StyleSheet, Platform, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// ... остальной код ...

const styles = StyleSheet.create({
  footerContainer: { flex: 1 / 3, alignItems: 'center' },
  optionsContainer: { flex: 1 / 3, justifyContent: 'center', alignItems: 'center' },
});
```

6. Системный манифест приложения (Configure status bar, splash screen and app icon)
Глобальный файл app.json содержит метаданные проекта.

```json
{
  "expo": {
    "name": "StickerSmash",
    "slug": "StickerSmash",
    "splash": {
      "resizeMode": "contain",
      "backgroundColor": "#25292e"
    },
    "ios": { "supportsTablet": true },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#25292e"
      }
    },
    "web": { "favicon": "./assets/images/favicon.png" }
  }
}
```

7. Дополнительные ресурсы (Learning resources)
Для углубления в экосистему Expo изучите следующие направления:

EAS Build — инструмент облачной компиляции нативных установочных пакетов под iOS (.ipa) и Android (.apk).

Разделение платформенного кода — углубленная работа с расширениями файлов для гибкой кастомизации под веб-интерфейсы (.web.tsx).
