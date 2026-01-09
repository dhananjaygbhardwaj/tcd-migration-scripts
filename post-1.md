---
title: 'Google Pixel/Nexus Bootloader Unlocking Guide'
description: 'A comprehensive tutorial that will walk you through the process of unlocking the bootloader of Google Pixel and Nexus devices using fastboot commands.'
coverImage: './images/Google-Pixel-Bootloader-Unlock-Guide.jpg'
date: '2022-05-29T09:25:48.000Z'
lastModified: '2025-07-24T05:43:09.000Z'
author: 'dhananjay'
categories:
  - 'how-to'
  - 'unlock-bootloader'
tags:
  - 'google-nexus'
  - 'google-pixel'
---

Pixel and Nexus devices from Google have always been admired by tech enthusiasts and developers alike. And that could be strongly attributed to the fact that the bootloader on these devices is easily unlockable. An unlocked bootloader allows you to reflash the device partitions and is essential if you wish to root, flash custom ROMs, or modify the software of your Pixel device. In this tutorial, I will take your through the completely process of unlocking the bootloader on Google Pixel and Nexus devices using `fastboot` commands. The method itself has been [provided by Google](https://source.android.com/docs/setup/test/running#unlocking-recent-devices) and does not require the use of any third-party tool or software such as in the case of other OEM Android devices. Before everything, let's first try and understand what a bootloader is, why it is locked in the first place, and why/when you may want to unlock it. It is a good practice to understand these things and how they work before you actually decide to follow the instructions..

<aside class="note" data-variant="tip"><div class="note__content"><strong>Who is this guide for?</strong> It does not matter if you're a beginner who is completely new to the scene, or someone who has had years of experience in rooting, flashing ROMs, etc, this guide is suitable for every user, regardless of their level of knowledge and experience in the field of Android software flashing/modding.</div></aside>

## What is Bootloader?

The Bootloader is a piece of program that is responsible for booting your Pixel/Nexus device. When you turn on your device, the bootloader brings up the kernel which then loads the Android operating system. Additionally, the bootloader is also responsible for determining if the device should be booted into the [Android Recovery Mode](https://en.wikipedia.org/wiki/Android_recovery_mode) or Fastboot Mode, which are loaded from a different partition than the main Android OS. The bootloader also guards the device state, and verifies the `boot` and `recovery` partitions to ensure that the device is running the manufacturer-authorized software. You may consider it as a gatekeeper to your phone's software. [Android's official documentation](https://source.android.com/devices/bootloader) is a great resource if you wish to learn more about the Android bootloader and boot-process.

## Why is the Bootloader Locked?

<figure><img class="wp-image-31656 size-full" src="./images/Google-Pixel-Bootloader-Lock-State-900x506.jpg" alt="Google Pixel device with a locked bootloader" width="900" height="506"><figcaption><a href="https://www.thecustomdroid.com/wp-content/uploads/2022/05/Google-Pixel-Bootloader-Lock-State-900x506.jpg"></a>Google Pixel device with a locked bootloader</figcaption></figure>

The bootloader of your Google Pixel/Nexus device (or any other Android device for that matter) is locked to ensure that device is running the firmware provided and installed by the manufacturer. This is done by:

*   Matching the firmware's digital signature against the one intended by the manufacturer. And if it does not match, then the device fails to boot.
*   Preventing users from flashing the bootloader or other device partitions.

## Why Unlock Bootloader on Google Pixel?

So, why would you want or need to unlock the bootloader of your Google Pixel/Nexus device? With a locked bootloader, your device is limited to the preinstalled firmware provided by the manufacturer and the features it offers. If you're interested in extensively modifying the stock firmware by rooting it or flashing a totally different firmware altogether, then you will need to unlock the bootloader of your Pixel/Nexus device. Things like [gaining root access](https://www.thecustomdroid.com/install-magisk-root-android-devices/), [installing a custom recovery](https://www.thecustomdroid.com/download-install-twrp-recovery-android/), [installing custom ROMs](https://www.thecustomdroid.com/how-to-flash-custom-rom/), etc involve flashing device partitions like `system`, `boot`, `recovery`, `vendor`, etc. And the bootloader in its locked state does not allow reflashing the device partitions. So, that is when you would need to unlock it.

## Which Devices are Supported?

You can use the instructions provided provided on this page to unlock the bootloader on every Google Pixel and Nexus device released to date. But just for the sake of clarity, the list below includes all Pixel devices supported by this guide, along with their codenames.

<table style="border-collapse: collapse; width: 100%; height: 720px;"><thead><tr style="font-weight: bold; height: 24px;"><th style="width: 50%; height: 24px;" scope="col">Google Pixel devices:</th><th style="width: 50%; height: 24px;" scope="col">Google Nexus devices:</th></tr></thead><tbody><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 9a (tegu)</td><td style="width: 50%; height: 24px;">Nexus 6P (angler)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 9 Pro Fold (comet)</td><td style="width: 50%; height: 24px;">Nexus 5X (bullhead)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 9 Pro XL (komodo)</td><td style="width: 50%; height: 24px;">Nexus 6 (shamu)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 9 Pro (caiman)</td><td style="width: 50%; height: 24px;">Nexus 9 LTE (volantisg)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 9 (tokay)</td><td style="width: 50%; height: 24px;">Nexus 9 Wi-Fi (volantis)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 8a (akita)</td><td style="width: 50%; height: 24px;">Nexus 5 (hammerhead)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 8 Pro (husky)</td><td style="width: 50%; height: 24px;">Nexus 7 Wi-Fi [2013] (razor)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 8 (shiba)</td><td style="width: 50%; height: 24px;">Nexus 7 Mobile [2013] (razorg)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel Fold (felix)</td><td style="width: 50%; height: 24px;">Nexus 10 (mantaray)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 7a (lynx)</td><td style="width: 50%; height: 24px;">Nexus 4 (occum)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 7 Pro (cheetah)</td><td style="width: 50%; height: 24px;">Nexus 7 Wi-Fi (nakasi)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 7 (panther)</td><td style="width: 50%; height: 24px;">Nexus 7 Mobile (nakasig)</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 6a (bluejay)</td><td style="width: 50%; height: 24px;">Galaxy Nexus</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 6 Pro (raven)</td><td style="width: 50%; height: 24px;">Nexus S</td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 6 (oriole)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 5a (barbet)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 5 (redfin)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 4a (sunfish)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 4 XL (coral)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 4 (flame)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 3a XL (bonito)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 3a (sargo)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 3 XL (crosshatch)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 3 (blueline)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 2 XL (taimen)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel 2 (walleye)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel XL (marlin)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel (sailfish)</td><td style="width: 50%; height: 24px;"></td></tr><tr style="height: 24px;"><td style="width: 50%; height: 24px;">Pixel C (ryu)</td><td style="width: 50%; height: 24px;"></td></tr></tbody></table>

## A Few Important Things

While I have been a part of the Android software modding community for more than a decade, I was once a novice too. And being new to something means you will have a lot of questions about everything and so is the case with bootloader unlocking. So, I have gathered the following list, highlighting some very important things that you should note before you decide to unlock the bootloader of your Pixel/Nexus device.

*   **Affects on device warranty**: The first and foremost question that everybody has is how bootloader unlocking affects the manufacturer-provided provided warranty and RMA process. In case of many other OEM Android devices, unlocking the bootloader completely invalidates the warranty offered by the manufacturer. This is specially discouraging as the manufacturers would not even cover a hardware fault if the bootloader is unlocked. But it's the completely opposite case with Google devices. Unlocking the bootloader of your Google Pixel/Nexus device DOES NOT void the manufacturer-provided warranty and/or the RMA process. I have verified this in the past with a Google customer support representative when my Pixel 2 XL experienced hardware issues within the offered warranty period.
*   **Unlocking the bootloader wipes all data**: The next very important thing is that unlocking the bootloader completely erases all the data stored on your phone. So you should always take a complete backup of all your data before you begin with the unlocking process. While this might feel annoying as you would need to go through the complete setup process again and restore your data afterwards. But it is important considering from a security standpoint.
*   **Bootloader unlocking and Android apps**: There are certain Android apps that may completely stop working if they detect an unlocked bootloader. While the percentage of apps that enforce such behavior is small, it is something worth keeping in mind. This is caused due to [failed SafetyNet checks](https://www.thecustomdroid.com/android-safetynet-hardware-attestation/). If you plan on [rooting your Pixel/Nexus device](https://www.thecustomdroid.com/install-magisk-root-android-devices/) after unlocking the bootloader, you could use [Universal SafetyNet Fix](https://www.thecustomdroid.com/fix-safetynet-hardware-attestation-guide/), Denylist or similar MagiskHide alternatives to completely hide root access and the bootloader lock status. This would allow you to use such apps without any issues.
*   **Android version does not affect bootloader unlocking process**: The method through which you unlock the bootloader is exactly the same and works regardless of the Android version your Pixel/Nexus device is running.

<aside class="note" data-variant="warning"><div class="note__content"><h3>Mobile carriers and bootloader unlocking</h3>Google Pixel and Nexus devices that are sold in partnership with specific mobile/network carriers are locked to the network and have OEM unlocking (the ability to unlock bootloader) disabled as long as the device is in contract. Some mobile carriers like T-Mobile, AT&amp;T, and Spectrum will allow you to unlock the bootloader after you have fully paid off for the phone. Once you have, you can contact the respective carrier to carrier-unlock (also referred to as "SIM unlock" or "network unlock") your phone, after which you can unlock the bootloader as usual following this guide. Unfortunately, Google Pixel or the older Nexus devices purchased from <a href="https://community.verizon.com/t5/Google-Pixel/Pixel-OEM-Unlocking-Support/td-p/1153573">Verizon cannot be bootloader unlocked</a> even if you perform a carrier-unlock. This is by design, and there's nothing anyone could do about it. Below are links to the device unlock support pages of the network carriers. These pages includes important information such as the requirement and instructions for performing a carrier/network-unlock.<ul><li><a href="https://www.t-mobile.com/support/devices/unlock-your-mobile-wireless-device">T-Mobile device unlock</a></li><li><a href="https://www.spectrum.net/support/mobile/how-to-unlock-your-spectrum-mobile-device">Unlock your Spectrum Mobile Device</a></li><li><a href="https://www.att.com/deviceunlock/">Unlock an AT&amp;T device</a></li></ul></div></aside>

## Before you begin

Here are some things that you are strongly advised to do before starting off with the instructions.

1.  **Take a backup**: As mentioned earlier on this page, unlocking the bootloader of your Pixel/Nexus phone erase all the stored data. This includes the call logs, text messages, installed apps and their data, as well as any other files that you might have stored on the phone's storage. So, make sure that you [take a complete backup of all the data on your phone](https://www.thecustomdroid.com/backup-android-device-guide/). You can restore this data after your phone's bootloader is fully unlocked.
2.  **Install required USB drivers**: Computers with the latest Windows operating system generally install the required USB drivers for your phone automatically. But that’s not always the case though, especially if you're working with fastboot protocol, or using an older version of Windows. So, if you’re operating on a Windows machine, you might want to download and install the [official Google USB drivers](https://www.thecustomdroid.com/google-android-usb-drivers/). If you’re using a macOS/Linux PC, you shouldn’t need any additional drivers at all.
3.  **Charge your phone**: If you're new to the concept of bootloader unlocking, I suggest you take all your time to fully read and understand the instructions. This should prevent you from making any errors. Having a sufficient battery charge in your phone will ensure that it doesn’t shut down during the process. I suggest charging your phone to a minimum of 40-50% battery level.

## Instructions

Now that you have a good understanding, let me finally show you how you can easily unlock the bootloader of your Pixel/Nexus device using Fastboot. The complete process is fairly simple and does not require the use of any external utilities or software, such as in case of several other manufacturers. The only things you will need to perform these instructions is your Google Pixel/Nexus device, a compatible USB cable, and a computer with Windows, macOS, or Linux OS installed. Let's begin!

### Step 1: Set up Android SDK Platform-Tools on Your PC

Unlocking the bootloader on Google Pixel and Nexus devices require the use of the `fastboot` command-line tool. This tool is a part of the [Android SDK Plaform-Tools](https://developer.android.com/studio/releases/platform-tools) component which also includes some other important tools such as `adb` and `systrace`. So, the first step of the unlocking process is to download and set up the Android Platform-Tools on your computer.

<aside class="note" data-variant="note"><div class="note__content"><strong>Note</strong>: While you could use one-click ADB/Fastboot installers like <a href="https://www.thecustomdroid.com/minimal-adb-and-fastboot-tool-for-windows/">Minimal ADB and Fastboot</a>, I recommend doing it manually as shown below. This is because one-click installers often include outdated platform-tools binaries, which may cause unusual errors during usage.</div></aside>

So, start by downloading the latest Android SDK Platform-Tools package according to your computer's OS from the links below:

*   [Windows](https://dl.google.com/android/repository/platform-tools-latest-windows.zip)
*   [macOS](https://dl.google.com/android/repository/platform-tools-latest-darwin.zip)
*   [Linux](https://dl.google.com/android/repository/platform-tools-latest-linux.zip)

After the [ZIP package](https://en.wikipedia.org/wiki/ZIP_\(file_format\)) has been downloaded, you will need to extract its contents on your computer to get the "**platform-tools**" folder. You can do this by using an archive utility such as [7-Zip](https://www.7-zip.org/) on a Windows computer, or the default archive utility built into macOS/Linux. The extracted folder contains the binary files of all the command-line tools including `fastboot`.

<figure><img class="size-full wp-image-31669" src="./images/Google-Pixel-BL-Unlock-Guide-Android-SDK-Platform-Tools.jpg" alt="Install Android SDK Platform-tools on your computer" width="900" height="556"><figcaption>"platform-tools" folder containing the fastboot tool on a Windows computer</figcaption></figure>

For convenience, I personally suggest moving the "platform-tools" folder to the [root directory](https://en.wikipedia.org/wiki/Root_directory) of the `C:\` drive of your Windows computer, or to the `Documents` directory of your macOS or Linux computer.

### Step 2: Open Command Window in Platform-Tools Folder

With the required tools now set up and ready to use, the next step is to launch the command-line window on your computer inside the [working directory](https://en.wikipedia.org/wiki/Working_directory). That is, inside the "platform-tools" folder.

An alternative to this step is to [add the platform-tools to your computer's PATH](https://www.thecustomdroid.com/use-adb-and-fastboot-windows-linux/). This way, you would be able to open the command-line window and use the Fastboot (and ADB) commands from any directory of your computer.

I have already covered a tutorial on [opening the Fastboot/ADB command window](https://www.thecustomdroid.com/open-adb-fastboot-command-window-in-platform-tools/) inside platform-tools folder. So head over to the linked page, follow the instructions and come back here to follow the next step.

<aside class="note" data-variant="tip"><div class="note__content"><strong>Basic command-line usage:</strong> When entering the commands, make sure to prepend them with a dot and backslash <code>.\</code> in Windows PowerShell, and a dot and forward slash <code>./</code> in Mac/Linux Terminal.</div></aside>

### Step 3: Enable OEM Unlocking

With Android 5.0 Lollipop, Google introduced the [OEM unlocking](https://www.thecustomdroid.com/enable-oem-unlocking-on-android/) (also referred to as "OEM unlock") option that needs to be enabled in order to unlock the bootloader on Google Pixel and Nexus devices. Under the hood, OEM unlocking basically sets the value of the `get_unlock_ability` property. The bootloader reads this property to decide whether or not to accept the bootloader unlock command. As a security measure to prevent unauthorized unlocking of the bootloader, the OEM unlocking option is disabled out-of-the-box on all Google Pixel/Nexus devices that support it. Which means that the `get_unlock_ability` is set to `0` and the bootloader will not accept the unlock command. So, you will need to enable OEM unlocking on your Pixel/Nexus device first. Doing so will set the value of the `get_unlock_ability` property to `1` and thus allow you to unlock the bootloader.

<aside class="note" data-variant="tip"><div class="note__content"><strong>Note</strong>: Nexus 5 and older devices do not support the OEM unlock option. If you're following this tutorial for the same, skip this step and follow the rest.</div></aside>

The OEM unlocking option resides inside the hidden Developer Options to prevent accidental access. So, you will first have to enable the Developer Options menu to access it. To enable OEM unlocking on your Google Pixel/Nexus device, follow the instructions below.

1.  Open the Settings menu and go to "**About phone**".
    
    <figure><img class="size-full wp-image-31670" src="./images/Google-Pixel-BL-Unlock-Guide-OEM-Unlocking-01.jpg" alt="Enable OEM Unlocking on Google Pixel - Go to Settings &gt; About phone" width="728" height="830"><figcaption>Go to Settings &gt; About phone and locate the Build number section</figcaption></figure>
    
2.  Scroll down to the very end and locate the "**Build number**" section.
    
    <figure><img class="size-full wp-image-31672" src="./images/Google-Pixel-BL-Unlock-Guide-OEM-Unlocking-02.jpg" alt="Repeatedly tap on Build Number section to enable Developer Options" width="900" height="994"><figcaption>Repeatedly tap "Build number" to enable Developer Options</figcaption></figure>
    
3.  Repeatedly tap the build number 7 times until you see the "**You're now a developer!**" message on the screen.
4.  Go back to Settings, tap "**System**" and then tap on "**Developer options**".
    
    <figure><img class="wp-image-31673 size-full" src="./images/Google-Pixel-BL-Unlock-Guide-OEM-Unlocking-03.jpg" alt="Turn ON the OEM Unlocking switch on Google Pixel" width="900" height="994"><figcaption>Turn ON the OEM Unlocking switch</figcaption></figure>
    
5.  Find "**OEM unlocking**" and tap the slider next to it. You might be prompted to enter your phone's PIN/Password/PIN.
6.  Finally, select "**Enable**" when prompted to allow OEM unlocking.
    
    <figure><img class="size-full wp-image-31674" src="./images/Google-Pixel-BL-Unlock-Guide-OEM-Unlocking-04.jpg" alt="Tap on Enable to finally enable OEM unlocking on Google Pixel" width="900" height="994"><figcaption>Press "Enable" to confirm</figcaption></figure>
    

<aside class="note" data-variant="note"><div class="note__content"><strong>Tip</strong>: If OEM unlock option is missing or greyed out, make sure that you have logged into your Google account and connected your phone to the internet via WiFi or mobile data.</div></aside>

That's it, you now have OEM unlocking enabled and your Pixel/Nexus device will now accept the bootloader unlock command and honor it.

### Step 4: Boot into Fastboot Mode

The `fastboot` tool that you will be using to unlock the bootloader can only communicate with your phone over a special interface known as **Fastboot mode**. So, the fourth step of the process is to boot your Google Pixel/Nexus device into Fastboot mode. Start by powering off your Pixel/Nexus device. Once the phone is completely turned off, use the keys combination for your device as mentioned in the table below.

<figure><img class="size-full wp-image-31658" src="./images/Google-Pixel-Boot-Fastboot-Mode.jpg" alt="Google Pixel Device in Fastboot Mode" width="900" height="506"><figcaption>Google Pixel device booted into Fastboot Mode</figcaption></figure>

<aside class="note" data-variant="note"><div class="note__content">If you're experienced with command-line, you can alternatively <a href="https://www.thecustomdroid.com/how-to-enable-usb-debugging-on-android-devices/">enable USB debugging</a> on your phone and then use the <code>adb reboot bootloader</code> command to boot your Pixel into Fastboot mode.</div></aside>

<table style="border-collapse: collapse; width: 100%; height: 1696px;"><thead><tr style="background-color: #323f4b; font-weight: bold;"><th style="width: 27.6504%; height: 32px;" scope="col">Device</th><th style="width: 54.0483%; height: 32px;" scope="col">Keys combination</th></tr></thead><tbody><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 6, Pixel 6 Pro, Pixel 6a</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 5, Pixel 5a (5G)</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 4a, Pixel 4a (5G)</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 4, Pixel 4 XL</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 3a, Pixel 3a XL</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 3, Pixel 3 XL</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel 2, Pixel 2 XL</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Pixel, Pixel XL</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Nexus 6P</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Nexus 5X</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Nexus 6</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 64px;"><td style="width: 27.6504%; height: 64px;">Nexus 9</td><td style="width: 54.0483%; height: 64px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Nexus 5</td><td style="width: 54.0483%; height: 32px;">Press and hold both <strong>Volume Up</strong> and <strong>Volume Down</strong> buttons then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Nexus 7, Nexus 7 3G</td><td style="width: 54.0483%; height: 32px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Nexus 10</td><td style="width: 54.0483%; height: 32px;">Press and hold both <strong>Volume Up</strong> and <strong>Volume Down</strong> buttons then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Nexus 4</td><td style="width: 54.0483%; height: 32px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Nexus 7 (2012), Nexus 7 3G (2012)</td><td style="width: 54.0483%; height: 32px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Galaxy Nexus</td><td style="width: 54.0483%; height: 32px;">Press and hold both <strong>Volume Up</strong> and <strong>Volume Down</strong> buttons then press and hold <strong>Power</strong> button.</td></tr><tr style="height: 32px;"><td style="width: 27.6504%; height: 32px;">Nexus S, Nexus SG</td><td style="width: 54.0483%; height: 32px;">Press and hold <strong>Volume Down</strong> button, then press and hold <strong>Power</strong> button.</td></tr></tbody></table>

### Step 5: Connect Device to PC and Verify Connection

With your Pixel/Nexus device in Fastboot mode, connect it to the computer via the USB cable. ![Connect Google Pixel in Fastboot Mode to Computer](./images/Google-Pixel-Fastboot-Mode-PC-Connection.jpg) Once that is done, you will need to ensure that your computer can communicate with your device over the `fastboot` protocol. To do this, go the command window that you opened earlier, input the following command, and hit Enter:

```
fastboot devices
```

Again, the command should be preceded with a dot immediately followed by a forward slash (`./`) on a Linux/macOS computer, or a dot followed by a backward slash (`.\`) on a Windows computer. The `fastboot devices` command should return an output with your device's unique ID, just as shown in the figure below.

<figure><img class="size-full wp-image-31661" src="./images/Google-Pixel-Fastboot-Devices-Command.jpg" alt="Verify connection over fastboot" width="900" height="507"><figcaption>fastboot devices command outputs the device ID</figcaption></figure>

In case you get an empty output, it means that your computer could not recognized your phone over `fastboot`. If so, it would require some simple troubleshooting at your end. Below are a few things that I would suggest checking:

*   Try switching to a different USB cable for connecting your phone to the computer.
*   USB 3.0/3.1/3.2 could sometimes cause issues with fastboot connections. Try using a USB 2.0 port in that case.
*   If you're using a Windows computer, try installing the [official Google USB drivers](https://www.thecustomdroid.com/google-android-usb-drivers/) and reboot your PC.

Once you have checked for the above, enter the `fastboot devices` command again and make sure that the output includes a device ID.

### Step 6: Use Fastboot to Unlock Bootloader of Your Pixel/Nexus Device

With everything ready, the final step is to use fastboot to unlock the bootloader on your Google Pixel/Nexus device. So, open up the command window, type in the following command, and just hit Enter:

```
fastboot flashing unlock
```

<aside class="note" data-variant="tip"><div class="note__content"><strong>Important note</strong>: Nexus devices manufactured before 2015 such as the Nexus 6, Nexus 4, etc do not support the <code>fastboot flashing unlock</code> command. For these devices, you will need to use the <code>fastboot oem unlock</code> command to unlock the bootloader.</div></aside>

<figure><img class="size-full wp-image-31662" src="./images/Google-Pixel-Fastboot-Bootloader-Unlock-Command.jpg" alt="Use the fastboot command to unlock bootloader on Google Pixel" width="1115" height="628"><figcaption>Use fastboot to unlock the bootloader on Google Pixel</figcaption></figure>

As soon as the command is sent, you should see a confirmation prompt on your device's screen. Use the Volume keys of your device and move the selector to "**UNLOCK THE BOOTLOADER**". Finally, press the Power key to confirm and unlock the bootloader of your Pixel/Nexus device.

<figure><img class="size-full wp-image-31663" src="./images/Google-Pixel-Bootloader-Unlock-Confirmation.jpg" alt="Confirm to unlock bootloader on Google Pixel" width="900" height="506"><figcaption>Select "Unlock the Bootloader" on your Google Pixel</figcaption></figure>

Your phone's bootloader will instantly be unlocked and it should reboot back into Fastboot Mode. The value of `Device state` in Fastboot Mode should be switched from `locked` to `unlocked`.

<figure><img class="size-full wp-image-31664" src="./images/Google-Pixel-Bootloader-Unlocked-State.jpg" alt="Google Pixel Bootloader Unlocked State Shown in Fastboot Mode" width="900" height="506"><figcaption>Unlocked state of bootloader shown in Fastboot Mode</figcaption></figure>

Now, reboot your Pixel/Nexus device back into the OS by entering the following command:

```
fastboot reboot
```

You will notice the unlocked bootloader warning message during the initial boot process. The message is completely normal and you can continue to use your device as normal. If you need more information about this message, it has been [published by Google](https://support.google.com/android/answer/6185381).

<figure><img class="size-full wp-image-31665" src="./images/Google-Pixel-Unlocked-Bootloader-Warning-Message.jpg" alt="Unlocked bootloader warning on Google Pixel shown at startup" width="900" height="506"><figcaption>Unlocked bootloader warning shown at startup on Google Pixel</figcaption></figure>

## Wrapping Up

So by now, the bootloader of your Pixel/Nexus device should be fully unlocked. You can now make your way to rooting, custom ROMs and kernels, other software mods, and customize your phone's UI, performance, and features the way you like. If you're new to the whole scene of flashing and modding, it will be very overwhelming at first. I would personally suggest starting off with something as simple as [rooting your device](https://www.thecustomdroid.com/install-magisk-root-android-devices/) (yes, it's actually quite simple) with the stock firmware installed. Then slowly learn and move towards more advanced things like custom recoveries, ROMs/kernels, and mods such as [Xposed Framework](https://www.thecustomdroid.com/lsposed-xposed-framework-guide/). On a personal note, please excuse the length of this guide. I know it's quite long given how fairly simple the process is. But as I said, I wanted this guide to be comprehensive, and understandable enough at the same time for everybody regardless of the level of their experience in the field. I hope it was helpful to you. If you feel there's anything that could be improved, added, or removed with regards to this guide, please share your feedback. And do not hesitate to comment if you have any questions, or if you face any problems while following the instructions.

<aside class="related-articles"><h3 class="related-articles__title">Further reading:</h3><div class="related-articles__content"><ul><li><a href="https://www.thecustomdroid.com/how-to-flash-factory-images-on-nexus-smartphones/">How to flash a factory image on Google Pixel and Nexus devices</a></li><li><a href="https://www.thecustomdroid.com/sideload-ota-update-stock-recovery-adb/">How to sideload OTA updates on Android</a></li><li><a href="https://www.thecustomdroid.com/install-ota-update-rooted-android-device-guide/">How to install OTA updates after rooting using Magisk</a></li></ul></div></aside>
