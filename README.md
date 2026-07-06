# Создание первого приложения на часы Huawei Watch GT6 Pro (2025год, HarmonyOS 6.0.0) 

![WatchScreenshot](assets/WatchScreenshot.png)


## Требования

1. Надо выбрать Lite Wearable. А не Wearable
2. Compaitable SDK 5.1.0(18)
3. На телефон установить HUAWEI DevEco Assistant для заливки приложения.
4. Акк разработчика

У меня GT6Pro, версия ОС 6.0.0
1. В кабинете разработчика надо добавить UUID часов в Устройства. Иначе ошибка  Installation failed: 31. Failed verify signature.
2. И только потом Automatic Generate Signature иначе часы не пропишутся.

Напиши иакой промпт. Тогда гугл подскажет как организовать UUID
> У меня Huawei GT6Pro lite wearable. Скачал DevEco Studio создал lite wearable проект. Пытаюсь залить на часы через Huawei DevEco assistant. Пишет ошибку Installation failed: 31. Failed verify signature. Для Compatible SDK 5.1.0(18)

---
## Ссылки

Тут HUAWEIDevEcoAssistant он для установки приложений на часы, которые через блютуз а не по вайфаю
 https://github.com/megaacheyounes/deveco-studio-assistant/blob/main/HUAWEIDevEcoAssistant_v1.2.1.600.apk

---

## Примечания
1. Wearable у меня не запускается, assistant пишет что не смог разпоковать пакет или формат, код 40.
2. Про ключи. Там надо эмулятор запустить(объязательно) и а настройках проекта галочку нажать automate generate, тогда он все сделает сам.

3. Скрипт litewearable_auto_run, глючно работает. После него поядвляется ошибка про hvig что он что то не нашел в путях. Тогда надо гасить процесс nodejs который demon, и тогда сборка снова начнет работать. Еше для скрипта в режиме разработчика надо разрешить тачи, он сам что то нажимает.

4. Тут какие то примеры, надо проверить https://gitee.com/openharmony/communication_netstack
5. Тут какие то печальные доки https://developer.huawei.com/consumer/en/doc/harmonyos-references-V14/syscap-list-litewearable-V14
---

## Кратко про UUID
1. Узнайте UDID часов (в HUAWEI DevEco Assistant)
2. Перейдите на [Портал для разработчиков Huawei](https://developer.huawei.com/consumer/en/console) и войдите под своим Huawei ID.
3. Перейдите в раздел AppGallery Connect ➔ Users and Permissions ➔ Connect API (или найдите раздел управления сертификатами, как описано в руководстве Huawei).
4. Создайте Сертификат (Certificate) (тип .cer), если у вас его еще нет.
5. Создайте Профиль (Provisioning Profile). При создании профиля обязательно укажите, что это разработка (Debug), и вставьте скопированный UDID ваших часов.
6. И только сейчас надо подписывать приложение, иначе он будет выдавать код 31 при установке.