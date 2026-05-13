"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Circle, Clock, Dumbbell, GraduationCap, Moon, Target, AlertTriangle, BookOpen, Code2 } from "lucide-react";

const days = [
  {
    key: "thu1",
    date: "5/14 周四",
    theme: "AI + AI 实验日",
    risk: "早八后容易掉线；实验课不能只做不记。",
    fixed: ["08:00-09:40 人工智能｜公共教学楼东 D205", "10:10-11:50 人工智能实验｜实验中心大楼 B 栋"],
    tasks: [
      ["07:00-07:40", "起床、洗漱、早餐、到教室", "08:00 前坐下"],
      ["08:00-09:40", "AI 课", "5 条核心概念 + 1 个问题"],
      ["10:10-11:50", "AI 实验", "记录实验目标、输入输出、关键代码/步骤"],
      ["14:20-15:20", "AI 实验整理", "目的、算法、运行结果、bug/疑问各一条"],
      ["15:40-16:30", "OS 预习/补债", "复述进程/线程/调度/同步中的一个主题"],
      ["19:30-20:30", "代数结构", "定义、例子、反例各 1 个"],
      ["20:45-21:30", "软件工程/TreeLearn", "写一个可独立负责的小任务清单"],
      ["23:20-23:40", "日复盘", "完成计分板 + 明天预习 3 个概念"],
    ],
    deliverable: "AI 实验笔记 1 页 + 代数结构概念卡 3 张",
  },
  {
    key: "fri",
    date: "5/15 周五",
    theme: "代数结构主修复日",
    risk: "数学课不能靠考前突击；今天要补定义和题。",
    fixed: ["08:00-09:40 代数结构｜公共教学楼 B 栋-东 B303"],
    tasks: [
      ["07:00-07:40", "起床、早餐、到教室", "不迟到"],
      ["08:00-09:40", "代数结构", "记录定义、定理条件、例题、疑问"],
      ["10:10-11:10", "课后回忆", "不看书重写今天内容框架"],
      ["14:30-15:30", "代数练习", "做 3-5 道题，写清步骤"],
      ["16:00-17:00", "信号与系统", "整理卷积/傅里叶/拉普拉斯/系统性质之一"],
      ["19:30-20:30", "OS 实验补债", "整理命令、现象、解释"],
      ["20:45-21:20", "运动", "走路/骑车/网球"],
      ["23:20-23:40", "复盘", "记录 1 条数学漏洞 + 1 条 OS 漏洞"],
    ],
    deliverable: "代数结构错题/漏洞记录 ≥2 条",
  },
  {
    key: "sat",
    date: "5/16 周六",
    theme: "补债日",
    risk: "周末容易失控；今天只清债，不开新花活。",
    fixed: ["无固定课"],
    tasks: [
      ["08:30-09:10", "起床、早餐、整理桌面", "学习环境清空"],
      ["09:30-10:30", "OS 核心概念", "画进程、内存、文件、同步概念图"],
      ["10:45-11:45", "OS 实验", "补齐命令、输出、解释、错误"],
      ["14:30-15:30", "AI", "整理一个算法：问题、输入、输出、评价指标"],
      ["15:45-16:45", "AI 实验", "跑通/复现一个最小步骤"],
      ["19:30-20:30", "代数结构", "做 3 道基础题"],
      ["20:40-21:20", "放松 + 运动", "娱乐不超过 45 分钟"],
      ["22:30-23:00", "周总结小稿", "写本周最危险课程和下周必须补什么"],
    ],
    deliverable: "OS 实验记录 1 份 + AI 实验最小可解释步骤 1 个",
  },
  {
    key: "sun",
    date: "5/17 周日",
    theme: "下周预备日",
    risk: "周日熬夜会直接拖垮周一早八和 OS 实验。",
    fixed: ["无固定课"],
    tasks: [
      ["08:40-09:20", "起床、早餐", "不赖床到中午"],
      ["09:30-10:30", "OS 预习", "写 5 个关键词"],
      ["10:45-11:45", "OS 实验准备", "确认环境、文件、命令、待问问题"],
      ["14:30-15:30", "软件工程", "整理 TreeLearn 任务状态"],
      ["15:45-16:30", "组内沟通准备", "写 3 个问题 + 1 个可交付小任务"],
      ["19:30-20:30", "信号与系统", "整理公式/性质表，不超过 1 页"],
      ["22:40-23:20", "周一准备", "包、电脑、电源、实验材料准备好"],
      ["23:50 前", "睡觉", "保护周一早八"],
    ],
    deliverable: "周一 OS/OS 实验问题清单 5 条",
  },
  {
    key: "mon",
    date: "5/18 周一",
    theme: "OS 高强度日 + 软件工程",
    risk: "这天课密度高，实验日志必须当天整理。",
    fixed: ["08:00-09:40 操作系统原理｜公共教学楼东 B205", "10:10-11:50 操作系统原理实验｜实验中心大楼 B 栋", "16:30-18:10 软件工程｜公共教学楼东 0104"],
    tasks: [
      ["07:00-07:40", "起床、早餐、到教室", "08:00 前坐下"],
      ["08:00-09:40", "OS", "5 条核心机制 + 1 个课堂问题"],
      ["10:10-11:50", "OS 实验", "边做边记步骤"],
      ["14:20-15:20", "OS 实验整理", "命令、现象、解释、错误、修复"],
      ["16:30-18:10", "软件工程", "记录需求、分工、自己的下一步"],
      ["19:30-20:20", "软件工程输出", "更新 issue/文档/代码/部署步骤之一"],
      ["20:35-21:20", "AI/代数轻复习", "只做回忆，不开新坑"],
      ["23:20-23:40", "复盘", "写下 OS 课后 3 个问题"],
    ],
    deliverable: "OS 实验日志 + 软件工程一个可见输出",
  },
  {
    key: "tue",
    date: "5/19 周二",
    theme: "信号 + AI + 形策",
    risk: "AI 教室 D20? 要提前确认；信号要做题型分类。",
    fixed: ["10:10-11:50 信号与系统｜公共教学楼 B 栋-东 302", "14:20-16:00 人工智能｜公共教学楼东 D20?", "16:30-18:10 形势与政策｜校内/户外"],
    tasks: [
      ["08:10-08:50", "起床、早餐", "不拖到 9 点后"],
      ["09:10-09:50", "信号预热", "看上次笔记，写 3 个待听问题"],
      ["10:10-11:50", "信号与系统", "记录题型：系统性质/变换/卷积/频响"],
      ["14:20-16:00", "AI", "记录算法假设、输入输出、评价指标"],
      ["16:30-18:10", "形势与政策", "到场，完成课堂基本记录"],
      ["19:30-20:30", "信号课后整理", "做 2 道基础题或重推一个公式"],
      ["20:45-21:30", "AI 复盘", "整理今天 AI 课 1 页笔记"],
      ["23:20-23:40", "复盘", "标记信号最不懂的一个点"],
    ],
    deliverable: "信号与系统题型分类笔记 1 页",
  },
  {
    key: "wed",
    date: "5/20 周三",
    theme: "思政 + OS 复盘日",
    risk: "下午 OS 之后必须当天重建，否则知识会散。",
    fixed: ["10:10-11:50 毛概｜公共教学楼东 B301", "14:20-16:00 操作系统原理｜公共教学楼 B 栋-东 B205"],
    tasks: [
      ["08:10-08:50", "起床、早餐", "正常启动"],
      ["09:10-09:50", "毛概预读/作业检查", "确认是否有提交物"],
      ["10:10-11:50", "毛概", "到场，记录课堂重点"],
      ["14:20-16:00", "OS", "重点听机制、状态转换、资源管理"],
      ["16:20-17:10", "OS 当天回忆", "不看书写出今天 OS 结构"],
      ["19:30-20:30", "代数结构", "复习周五内容，补 2 道题"],
      ["20:45-21:30", "软件工程/TreeLearn", "检查任务阻塞，写清卡点"],
      ["23:20-23:40", "复盘", "OS 错题/漏洞记录 1 条"],
    ],
    deliverable: "OS 课堂内容重建 1 页",
  },
  {
    key: "thu2",
    date: "5/21 下周四",
    theme: "AI + AI 实验闭环日",
    risk: "要形成实验报告骨架，不要又只留下零散记录。",
    fixed: ["08:00-09:40 人工智能｜公共教学楼东 D205", "10:10-11:50 人工智能实验｜实验中心大楼 B 栋"],
    tasks: [
      ["07:00-07:40", "起床、早餐、到教室", "不迟到"],
      ["08:00-09:40", "AI", "记录算法、假设、应用场景、疑问"],
      ["10:10-11:50", "AI 实验", "完成实验步骤记录"],
      ["14:20-15:20", "AI 实验整理", "报告骨架：目的、方法、结果、问题"],
      ["15:40-16:30", "OS/AI 总复盘", "各写 5 个关键词 + 3 个漏洞"],
      ["19:30-20:30", "下周计划草稿", "按课程列出下周最危险任务"],
      ["20:40-21:10", "运动", "走路/骑车/网球"],
      ["23:00-23:30", "一周复盘", "统计计分板，决定下周重点"],
    ],
    deliverable: "AI 实验报告骨架 + 本周课程漏洞清单",
  },
];

const scoreItems = [
  { id: "attendance", label: "今天应上的课全部到场", icon: GraduationCap },
  { id: "focus", label: "完成 ≥2 个 50 分钟专注学习块", icon: Clock },
  { id: "independent", label: "独立完成题目/实验步骤 ≥3 个", icon: Target },
  { id: "mistake", label: "写了 ≥1 条错题/漏洞记录", icon: AlertTriangle },
  { id: "review", label: "当天复习了至少 1 门课", icon: BookOpen },
  { id: "screen", label: "游戏/短视频 ≤45 分钟", icon: Circle },
  { id: "sleep", label: "00:20 前关机", icon: Moon },
];

const courseTargets = [
  ["操作系统原理", "2 页概念图/课堂重建 + 1 份实验日志"],
  ["OS 实验", "命令-现象-解释-错误-修复记录"],
  ["人工智能", "每节课整理 1 个算法或概念"],
  ["AI 实验", "形成 1 份可转实验报告的记录"],
  ["信号与系统", "1 页题型分类 + 2-3 道基础题"],
  ["代数结构", "定义、例子、反例、错题各不少于 2 条"],
  ["软件工程", "TreeLearn 至少 1 个可见输出"],
];

function cnScoreLevel(score) {
  if (score >= 6) return "稳定推进";
  if (score >= 4) return "勉强合格";
  return "需要止损";
}

export default function WeeklyCourseRecoveryWebsite() {
  const [selectedDay, setSelectedDay] = useState(days[0].key);
  const [checked, setChecked] = useState({});
  const [compact, setCompact] = useState(false);

  const day = days.find((item) => item.key === selectedDay) || days[0];
  const score = useMemo(() => scoreItems.filter((item) => checked[`${selectedDay}-${item.id}`]).length, [checked, selectedDay]);

  const toggle = (id) => {
    const key = `${selectedDay}-${id}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]"
        >
          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-6 md:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge className="rounded-full px-3 py-1">2026/5/14 - 2026/5/21</Badge>
                <Badge variant="secondary" className="rounded-full px-3 py-1">课程恢复周</Badge>
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl">每日安排 + 积分模板</h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 md:text-lg">
                目标不是把每一天塞满，而是每天留下一个可见学习证据：课堂笔记、实验日志、错题记录、概念图或 TreeLearn 输出。
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <Target className="mb-3 h-5 w-5" />
                  <p className="font-semibold">优先级 1</p>
                  <p className="mt-1 text-sm text-slate-600">保住 OS / AI / 实验课，所有实验当天留记录。</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <BookOpen className="mb-3 h-5 w-5" />
                  <p className="font-semibold">优先级 2</p>
                  <p className="mt-1 text-sm text-slate-600">代数结构、信号与系统小剂量持续修复。</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                  <Code2 className="mb-3 h-5 w-5" />
                  <p className="font-semibold">优先级 3</p>
                  <p className="mt-1 text-sm text-slate-600">软件工程保持可见输出，不只停留在理解。</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-6 md:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">今日积分</p>
                  <p className="mt-1 text-5xl font-bold">{score}/7</p>
                </div>
                <div className="rounded-2xl bg-white p-3 ring-1 ring-slate-200">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
              </div>
              <p className="mt-4 rounded-2xl bg-slate-100 p-4 text-sm leading-6 text-slate-700">
                状态：<span className="font-semibold text-slate-950">{cnScoreLevel(score)}</span>。低于 4 分，第二天先补一个 50 分钟学习块，再考虑娱乐。
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge variant="outline" className="rounded-full">00:20 前关机</Badge>
                <Badge variant="outline" className="rounded-full">每天运动 20 分钟</Badge>
                <Badge variant="outline" className="rounded-full">AI 前先独立 25 分钟</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Tabs value={selectedDay} onValueChange={setSelectedDay} className="w-full overflow-x-auto">
            <TabsList className="h-auto min-w-max flex-wrap justify-start rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
              {days.map((item) => (
                <TabsTrigger key={item.key} value={item.key} className="rounded-xl px-3 py-2 text-sm">
                  {item.date}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Button variant="outline" className="rounded-2xl" onClick={() => setCompact(!compact)}>
            {compact ? "展开时间块" : "紧凑模式"}
          </Button>
        </div>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            key={day.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-6 md:p-8">
                <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">{day.date}</p>
                    <h2 className="mt-1 text-2xl font-bold md:text-3xl">{day.theme}</h2>
                  </div>
                  <Badge variant="secondary" className="rounded-full px-3 py-1">最小交付物</Badge>
                </div>

                <div className="mb-5 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900 ring-1 ring-amber-200">
                  <div className="flex gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{day.risk}</p>
                  </div>
                </div>

                <div className="mb-6 grid gap-3 md:grid-cols-2">
                  {day.fixed.map((item) => (
                    <div key={item} className="rounded-2xl bg-slate-100 p-4 text-sm font-medium text-slate-700">
                      {item}
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  {day.tasks.map(([time, task, standard], index) => (
                    <div key={`${time}-${task}`} className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 md:grid-cols-[110px_1fr_1fr]">
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                        <Clock className="h-4 w-4" />
                        {time}
                      </div>
                      <div className="font-semibold text-slate-950">{task}</div>
                      {!compact && <div className="text-sm leading-6 text-slate-600">完成标准：{standard}</div>}
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
                  <p className="text-sm text-slate-300">今日最小交付物</p>
                  <p className="mt-1 text-lg font-semibold">{day.deliverable}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="space-y-5">
            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold">每日积分模板</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">每天晚上 23:30 前勾选。不要靠感觉评价，要看证据。</p>
                <div className="mt-5 space-y-2">
                  {scoreItems.map((item) => {
                    const Icon = item.icon;
                    const isChecked = checked[`${selectedDay}-${item.id}`];
                    return (
                      <button
                        key={item.id}
                        onClick={() => toggle(item.id)}
                        className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left text-sm shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
                      >
                        {isChecked ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                        <Icon className="h-4 w-4 text-slate-500" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold">抗 AI 依赖协议</h3>
                <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  <p>1. 自己先做 25 分钟，哪怕结果不完整。</p>
                  <p>2. 向 AI 问提示、排查路径，不直接要最终答案。</p>
                  <p>3. 用自己的话重写答案或实验解释。</p>
                  <p>4. 做一个验证动作：运行、重做、检查定义条件。</p>
                  <p>5. 写一条漏洞记录：哪里不会、正确方法、重做时间。</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">生活底线</h3>
              <div className="mt-4 grid gap-3">
                <div className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200"><Moon className="h-5 w-5" /><p className="text-sm">有 8 点课：07:00 起；无 8 点课：08:10 前起。00:20 前关机。</p></div>
                <div className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200"><Dumbbell className="h-5 w-5" /><p className="text-sm">每天至少 20 分钟走路、慢跑、骑车或网球基础练习。</p></div>
                <div className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200"><AlertTriangle className="h-5 w-5" /><p className="text-sm">游戏/短视频每天 ≤45 分钟；实验未完成当天 ≤20 分钟。</p></div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold">每门课最低完成标准</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {courseTargets.map(([course, target]) => (
                  <div key={course} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                    <p className="font-semibold">{course}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{target}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </section>
    </main>
  );
}
