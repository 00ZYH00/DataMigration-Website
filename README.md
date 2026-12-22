# 📦 DataMigration

> Windows 企业级数据迁移工具

![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11-blue)
![Language](https://img.shields.io/badge/Language-C%23-purple)
![Framework](https://img.shields.io/badge/Framework-.NET%2010-512BD4)
![UI](https://img.shields.io/badge/UI-WPF-0078D4)
![Version](https://img.shields.io/badge/Version-0.9.8.7-green)
![Status](https://img.shields.io/badge/Status-Development-orange)

## 项目简介

DataMigration 是一款基于 C#、.NET 和 WPF 开发的 Windows 数据迁移工具，面向企业电脑换机、硬盘数据迁移及 IT 运维场景。

## ✨ 核心功能

| 功能 | 说明 |
|---|---|
| 📁 文件选择 | 支持文件、文件夹及常用目录选择 |
| 📂 磁盘浏览 | 类似 Windows 资源管理器的浏览界面 |
| 🚀 数据迁移 | 支持本地磁盘及外接存储设备迁移 |
| 📊 进度监控 | 实时显示迁移进度和传输速度 |
| ⏱️ 时间预估 | 动态估算剩余迁移时间 |
| 🔐 完整性校验 | 检查迁移文件完整性 |
| 🔄 中断恢复 | 检测未完成任务并支持恢复 |
| 💽 SMART 检测 | 获取磁盘健康及相关信息 |
| 📋 日志报告 | 导出迁移明细、异常及汇总报告 |
| 🖥️ 后台运行 | 支持后台运行及悬浮进度显示 |

## 🛠️ 技术架构

| 类别 | 技术 |
|---|---|
| 开发语言 | C# |
| UI 框架 | WPF |
| 运行框架 | .NET 10 |
| 操作系统 | Windows 10 / 11 |
| 诊断脚本 | PowerShell |
| 版本管理 | Git |

## 📂 项目目录

- `DataMigration/` — WPF 主程序源码
- `Tests/` — 引擎回归测试
- `Build_V098.ps1` — 构建脚本
- `README.md` — 项目说明

## 🚀 开始构建

安装 .NET 10 SDK 后，在源码目录运行

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\DataMigration_V0.9.8.7_Sanitized_Source\DataMigration_V0987\Build_V098.ps1
```

## 📖 详细文档

[完整项目说明](./DataMigration_V0.9.8.7_Sanitized_Source/DataMigration_V0987/README.md)

[版本更新说明](./DataMigration_V0.9.8.7_Sanitized_Source/DataMigration_V0987/V0987_更新说明.md)

## 📌 项目状态

当前版本为 V0.9.8.7，持续开发与测试中。

## 📸 软件界面展示

### 1. 软件主界面
![软件主界面](Data/1.png)

### 2. 平铺文件浏览
![平铺文件浏览](Data/2.png)

### 3. 详细信息浏览
![详细信息浏览](Data/3.png)

### 4. 迁移进度监控
![迁移进度监控](Data/4.png)

### 5. 硬盘 SMART 健康检测
![SMART 检测](Data/5.png)

### 6. 运行日志
![运行日志](Data/6.png)

### 7. 迁移结果与速度曲线
![迁移结果](Data/7.png)

### 8. HTML 迁移报告
![迁移报告](Data/8.png)

### 9. 后台迁移悬浮球
![迁移悬浮球](Data/9.png)
