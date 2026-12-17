> **更省事的方式：** 如果使用 [📱 · App](#/app)，应用会自动下载、解压并把 `waypoints.json` 直接写入 `uni` 文件夹，点一下 **使用** 即可跳过下面的步骤 1 到步骤 8。如果你想手动操作或使用其他来源的文件，按以下步骤操作即可。

## 第一部分：解压并将文件复制到 `uni` 文件夹

步骤 1：前往 [📦 · 文件库](#/files)（或其他来源）下载所需文件包，文件会以 `.zip` 压缩包形式保存在 `Downloads` 文件夹中。
![Downloads 文件夹中已下载的 ZIP 压缩包](img/step-01.webp)

步骤 2：右键点击该 `.zip` 文件并选择 **Extract All**（全部解压缩），在弹出窗口中点击 **Extract** 开始解压。
![解压窗口中点击 Extract 按钮](img/step-02.webp)

步骤 3：解压完成后，旁边会出现同名文件夹，双击将其打开。
![解压后生成的文件夹](img/step-03.webp)

步骤 4：双击打开里面的子文件夹（如果是拆分版 Split 文件，这里会显示 `1. Chest`、`2. Combat Chest` 等编号文件夹，打开你想跑的那一个）。
![打开内部子文件夹](img/step-04.webp)

步骤 5：里面包含 `README.txt` 和 `waypoints.json`。请先双击打开 `README.txt`，仔细阅读其中的注意事项。
![先打开阅读 README.txt](img/step-05.webp)

步骤 6：右键点击 `waypoints.json`，选择 **Copy**（或按 `Ctrl + C` 复制）。
![复制 waypoints.json 文件](img/step-06.webp)

步骤 7：在左侧边栏点击 **Local Disk (C:)**，在右上角搜索框输入 `uni`，然后打开找到的 `uni` 文件夹。
![在 C 盘搜索并打开 uni 文件夹](img/step-07.webp)

步骤 8：将刚刚复制的 `waypoints.json` 粘贴（`Ctrl + V`）到这里。**重要提示：** `uni` 文件夹内同一时间**只能保留一个 `waypoints.json` 文件**（切换路线时直接覆盖或删掉旧文件）。
![将 waypoints.json 粘贴到 C:\uni](img/step-08.webp)

## 第二部分：在 Unicore 中加载文件并绑定快捷键

步骤 9：启动 Unicore 并进入游戏。打开菜单后，点击左侧边栏的 **Teleports** 标签页。
![在 Unicore 中切换到 Teleports 标签页](img/step-09.webp)

步骤 10：先切到 **Warning** 子标签页并打开确认开关，以启用传送功能。
![在 Warning 标签页中开启确认开关](img/step-10.webp)

步骤 11：开启后，点击顶部的 **Custom** 子标签页。
![切换到 Custom 子标签页](img/step-11.webp)

步骤 12：在 **Settings** 区域务必打开 **General** 开关（如果不开启，加载的点位不会生效）。
![在 Settings 中开启 General 开关](img/step-12.webp)

步骤 13：在 **Config** 区域点击 **Load Items**，右侧列表就会载入 `waypoints.json` 中的全部传送点。
![点击 Load Items 加载传送点列表](img/step-13.webp)

步骤 14：建议右键点击 **Teleport**、**Previous Point** 和 **Next Point** 这 3 个按钮，为它们分别绑定快捷键。
![右键这 3 个按钮绑定快捷键：Teleport、Previous Point、Next Point](img/step-14.webp)

步骤 15：点击 **Key** 输入框设置你最顺手的按键，或者参考刚才读过的 `README.txt` 里的推荐按键（也可能是你刚才跳过、现在才补看的那份 ==）。
![在 Hotkey Key 框中设置快捷键](img/step-15.webp)

步骤 16：切到左侧边栏的 **Configs**，点击 **+ Create New** 保存当前配置。下次进游戏只需点击 **Load** 即可一键恢复全部设置。
![在 Configs 页面点击 Create New 保存配置](img/step-16.webp)

---

全部完成！你也可以花点时间看看 Unicore 的其他标签页，按习惯微调功能设置。如果遇到跑图顺序、解谜失误或任务未触发等问题，可以先查看 [❓ · 常见问题](#/faq)。
