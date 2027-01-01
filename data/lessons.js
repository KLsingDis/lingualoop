// 由 node tools/build-course.js 生成，请编辑 lessons/*.json。
const LESSONS = [
  {
    "level": "零基础",
    "license": "原创 · MIT",
    "id": "en-00-first-sounds",
    "lang": "en",
    "title": "英语第一课 · 从字母到 Sam",
    "goal": "区分字母名与词音，尝试拼读 Sam。",
    "phrases": [
      [
        "s",
        "词首 /s/，像 sun 开头"
      ],
      [
        "a",
        "/æ/，像 am 开头"
      ],
      [
        "m",
        "词首 /m/，像 moon 开头"
      ]
    ],
    "example": "Sam /sæm/",
    "exampleAudio": "Sam",
    "tip": "按 S → A → M 输入 Sam。字母 A 的名称是 /eɪ/，在 Sam 中发 /æ/。先听整词，再尝试把 /s/、/æ/、/m/ 连起来。",
    "practice": {
      "listen": {
        "source": "Sam",
        "prompt": "听到哪个名字？",
        "options": [
          "Sam",
          "Max",
          "Pam"
        ],
        "answer": "Sam"
      },
      "read": {
        "source": "am",
        "prompt": "哪个音对应最前面的 a？",
        "options": [
          "/æ/",
          "/m/",
          "/s/"
        ],
        "answer": "/æ/"
      },
      "speak": {
        "prompt": "把 /s/、/æ/、/m/ 连起来。",
        "model": "Sam",
        "criteria": "对照播放示例，核对发音和顺序。"
      },
      "write": {
        "prompt": "输入由 /s/、/æ/、/m/ 组成的名字。",
        "answers": [
          "Sam"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "am",
        "prompt": "听到哪个词？",
        "options": [
          "Sam",
          "am",
          "as"
        ],
        "answer": "am"
      },
      "read": {
        "source": "Sam",
        "prompt": "哪个音对应最后的 m？",
        "options": [
          "/æ/",
          "/s/",
          "/m/"
        ],
        "answer": "/m/"
      },
      "speak": {
        "prompt": "把 /æ/、/m/ 连起来。",
        "model": "am",
        "criteria": "对照播放示例，核对发音和顺序。"
      },
      "write": {
        "prompt": "输入由 /æ/、/m/ 组成的词。",
        "answers": [
          "am"
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-01-cafe",
    "title": "在咖啡店点单",
    "goal": "听清饮品和数量，给同伴发一条点单消息。",
    "phrases": [
      [
        "tea",
        "茶"
      ],
      [
        "coffee",
        "咖啡"
      ],
      [
        "two cups of",
        "两杯……"
      ],
      [
        "please",
        "请"
      ]
    ],
    "example": "Two cups of tea, please. — 请给我两杯茶。",
    "tip": "一杯用 a cup of，两杯用 two cups of。先说数量，再说饮品。加上 to go 就是打包。",
    "practice": {
      "listen": {
        "source": "One cup of coffee and two cups of tea, please.",
        "prompt": "客人要几杯茶？",
        "options": [
          "一杯",
          "两杯",
          "三杯"
        ],
        "answer": "两杯"
      },
      "speak": {
        "prompt": "你在柜台，点一杯茶并说明要打包。",
        "model": "A cup of tea to go, please.",
        "criteria": "说清一杯、茶、打包三个信息，能连贯说完。"
      },
      "read": {
        "source": "Order 16: two coffees, one tea. The tea is for Mia.",
        "prompt": "Mia 喝什么？",
        "options": [
          "茶",
          "咖啡",
          "水"
        ],
        "answer": "茶"
      },
      "write": {
        "prompt": "给店员留言，请给我两杯咖啡。用 cups of 和 please。",
        "answers": [
          "Two cups of coffee, please.",
          "Two cups of coffee please.",
          "Please give me two cups of coffee."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Two cups of coffee to go, and a tea for here.",
        "prompt": "要带走的是哪一份？",
        "options": [
          "一杯茶",
          "一杯咖啡",
          "两杯咖啡"
        ],
        "answer": "两杯咖啡"
      },
      "speak": {
        "prompt": "同伴要两杯茶，你再加一杯咖啡。请一次说完。",
        "model": "Two cups of tea and a cup of coffee, please.",
        "criteria": "两种饮品的数量都对，能礼貌地提出请求。"
      },
      "read": {
        "source": "Sam: I have the coffee. Can you get two teas to go?",
        "prompt": "Sam 还想让你买什么？",
        "options": [
          "两杯咖啡",
          "两杯茶",
          "一杯茶"
        ],
        "answer": "两杯茶"
      },
      "write": {
        "prompt": "发消息点一杯茶，说明打包。用 to go 和 please。",
        "answers": [
          "A cup of tea to go, please.",
          "One tea to go, please.",
          "A tea to go, please.",
          "A cup of tea to go please.",
          "One cup of tea to go, please."
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-02-meet",
    "title": "约好见面时间",
    "goal": "听出时间变化，确认见面时间和地点。",
    "phrases": [
      [
        "Let's meet",
        "我们见面吧"
      ],
      [
        "at noon",
        "在中午"
      ],
      [
        "at the station",
        "在车站"
      ],
      [
        "at the park",
        "在公园"
      ]
    ],
    "example": "Let's meet at the park at noon. — 我们中午在公园见。",
    "tip": "见面地点和钟点都可以用 at。中午说 at noon，三点说 at three。听到 instead 要留意改后的安排。",
    "practice": {
      "listen": {
        "source": "Let's meet at the station at noon. The park is too far.",
        "prompt": "在哪里见面？",
        "options": [
          "公园",
          "车站",
          "咖啡店"
        ],
        "answer": "车站"
      },
      "speak": {
        "prompt": "邀请朋友三点在公园见。",
        "model": "Let's meet at the park at three.",
        "criteria": "有邀请，地点是公园，钟点是三点。"
      },
      "read": {
        "source": "Ben: Is noon OK? Mia: I work until two. Can we meet at three instead? Ben: Yes!",
        "prompt": "最后定在几点？",
        "options": [
          "十二点",
          "两点",
          "三点"
        ],
        "answer": "三点"
      },
      "write": {
        "prompt": "用 Let's meet 写一条邀请，中午在车站见。",
        "answers": [
          "Let's meet at the station at noon.",
          "Let's meet at noon at the station."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I can't meet at three. Let's meet at noon instead.",
        "prompt": "改到几点？",
        "options": [
          "中午十二点",
          "三点",
          "两点"
        ],
        "answer": "中午十二点"
      },
      "speak": {
        "prompt": "朋友提议在公园见。请把地点改成车站，时间定为中午。",
        "model": "Let's meet at the station at noon instead.",
        "criteria": "说明更换地点，车站和中午两个信息准确。"
      },
      "read": {
        "source": "Meet at the park at two. If it rains, meet at the station. It is raining now.",
        "prompt": "现在应该去哪里？",
        "options": [
          "车站",
          "公园",
          "家"
        ],
        "answer": "车站"
      },
      "write": {
        "prompt": "用 Let's meet 写一条邀请，三点在公园见。时间用英文。",
        "answers": [
          "Let's meet at the park at three.",
          "Let's meet at three at the park.",
          "Let's meet at the park at three o'clock."
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-03-directions",
    "title": "在车站找出口",
    "goal": "听懂转弯提示，问清出口并发路线给朋友。",
    "phrases": [
      [
        "turn left",
        "向左转"
      ],
      [
        "turn right",
        "向右转"
      ],
      [
        "exit",
        "出口"
      ],
      [
        "stairs",
        "楼梯"
      ]
    ],
    "example": "Turn left at the stairs. — 到楼梯处向左转。",
    "tip": "at 后接转弯的地点。问哪个出口通往某地，可以说 Which exit leads to ...?",
    "practice": {
      "listen": {
        "source": "For the museum, turn right at the stairs. The park is on the left.",
        "prompt": "去博物馆在楼梯处怎么走？",
        "options": [
          "左转",
          "右转",
          "直走"
        ],
        "answer": "右转"
      },
      "speak": {
        "prompt": "向站务员询问哪个出口通往公园。",
        "model": "Which exit leads to the park?",
        "criteria": "问到出口，明确目的地是公园。"
      },
      "read": {
        "source": "Exit A → Park · Exit B → Museum · Exit C → Bus stop",
        "prompt": "去坐公交车走哪个出口？",
        "options": [
          "A 口",
          "B 口",
          "C 口"
        ],
        "answer": "C 口"
      },
      "write": {
        "prompt": "给朋友写一句指路消息，用 Turn 开头，告诉他在楼梯处右转。",
        "answers": [
          "Turn right at the stairs.",
          "Turn right at the staircase."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Exit B is closed. For the museum, use Exit A today.",
        "prompt": "今天去博物馆应走哪个出口？",
        "options": [
          "A 口",
          "B 口",
          "C 口"
        ],
        "answer": "A 口"
      },
      "speak": {
        "prompt": "朋友想去公交站，请告诉他在楼梯处左转。",
        "model": "Turn left at the stairs for the bus stop.",
        "criteria": "说明转弯地点、方向和目的地。"
      },
      "read": {
        "source": "To the library: go past the stairs and turn left at the clock.",
        "prompt": "在哪里左转？",
        "options": [
          "楼梯处",
          "钟旁",
          "图书馆内"
        ],
        "answer": "钟旁"
      },
      "write": {
        "prompt": "用 Take 开头，发消息让朋友走 C 口。",
        "answers": [
          "Take Exit C.",
          "Take the C exit."
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-04-shopping",
    "title": "挑尺码和换货",
    "goal": "听懂折后价，询问尺码并给店员写换货请求。",
    "phrases": [
      [
        "blue",
        "蓝色的"
      ],
      [
        "medium",
        "中码"
      ],
      [
        "large",
        "大码"
      ],
      [
        "exchange",
        "换货"
      ],
      [
        "receipt",
        "收据"
      ]
    ],
    "example": "Do you have this in blue? — 这件有蓝色的吗？",
    "tip": "in 后面可以放颜色或尺码。exchange A for B 表示把 A 换成 B。",
    "practice": {
      "listen": {
        "source": "The blue shirt was thirty dollars. Today it is twenty dollars.",
        "prompt": "蓝色衬衫今天多少钱？",
        "options": [
          "10 美元",
          "20 美元",
          "30 美元"
        ],
        "answer": "20 美元"
      },
      "speak": {
        "prompt": "拿起一件衬衫，问店员有没有中码。",
        "model": "Do you have this shirt in medium?",
        "criteria": "问的是这件衬衫，尺码是中码。"
      },
      "read": {
        "source": "Blue shirts: small and large only. White shirts: all sizes.",
        "prompt": "哪种衬衫有中码？",
        "options": [
          "只有蓝色",
          "两种都有",
          "只有白色"
        ],
        "answer": "只有白色"
      },
      "write": {
        "prompt": "给店员写“这件有大码的吗”，用 Do you have this 开头。",
        "answers": [
          "Do you have this in large?",
          "Do you have this in a large?",
          "Do you have this in size large?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "We have the blue shirt in medium. For a large, we only have white.",
        "prompt": "现在大码只有什么颜色？",
        "options": [
          "白色",
          "蓝色",
          "黑色"
        ],
        "answer": "白色"
      },
      "speak": {
        "prompt": "向店员询问能否把这件衬衫换成大码。",
        "model": "Can I exchange this shirt for a large?",
        "criteria": "提出换货，指出衬衫和所需尺码。"
      },
      "read": {
        "source": "Exchanges within seven days. Bring the shirt and your receipt. No refunds.",
        "prompt": "除了衬衫，换货还要带什么？",
        "options": [
          "包装盒",
          "收据",
          "银行卡"
        ],
        "answer": "收据"
      },
      "write": {
        "prompt": "用 Can I exchange 开头，问能否把这件换成中码。",
        "answers": [
          "Can I exchange this for a medium?",
          "Can I exchange this for a size medium?",
          "Can I exchange this for a medium one?"
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-05-booking",
    "title": "预约和改期",
    "goal": "从电话留言中找出空档，预约并确认改期。",
    "phrases": [
      [
        "appointment",
        "预约"
      ],
      [
        "available",
        "有空的"
      ],
      [
        "on Monday",
        "在周一"
      ],
      [
        "on Friday",
        "在周五"
      ],
      [
        "at ten",
        "在十点"
      ]
    ],
    "example": "Is ten on Monday available? — 周一十点有空吗？",
    "tip": "十点用 at ten，星期用 on。先用 Is ... available? 问空档，再用 I can come ... 确认。",
    "practice": {
      "listen": {
        "source": "Monday at ten is full. We have an opening at eleven on Monday.",
        "prompt": "周一还能约几点？",
        "options": [
          "九点",
          "十点",
          "十一点"
        ],
        "answer": "十一点"
      },
      "speak": {
        "prompt": "给理发店打电话，问周五十点还有没有空位。",
        "model": "Is ten on Friday available?",
        "criteria": "说出周五和十点，问能否预约。"
      },
      "read": {
        "source": "Booking confirmed: Friday, 10 am. Please arrive at 9:50 am.",
        "prompt": "预约正式开始的时间是几点？",
        "options": [
          "九点五十",
          "十点",
          "十点五十"
        ],
        "answer": "十点"
      },
      "write": {
        "prompt": "给前台写“我周一十点能来”，用 I can come 开头。",
        "answers": [
          "I can come at ten on Monday.",
          "I can come on Monday at ten.",
          "I can come at 10 on Monday.",
          "I can come on Monday at 10."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Your appointment has moved from Monday to Friday. The time is still ten.",
        "prompt": "新预约在哪天？",
        "options": [
          "周五",
          "周一",
          "周三"
        ],
        "answer": "周五"
      },
      "speak": {
        "prompt": "原定周一的预约有冲突，问能否改到周五。",
        "model": "Can I move my appointment from Monday to Friday?",
        "criteria": "说清原来和希望改到的日期。"
      },
      "read": {
        "source": "Friday: 9 am taken · 10 am taken · 11 am free",
        "prompt": "周五可以预约哪个时段？",
        "options": [
          "九点",
          "十一点",
          "十点"
        ],
        "answer": "十一点"
      },
      "write": {
        "prompt": "用 Can I move 开头，问能否把我的预约改到周五。",
        "answers": [
          "Can I move my appointment to Friday?",
          "Can I move my appointment to this Friday?"
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-06-handover",
    "title": "交接班和截止时间",
    "goal": "听清任务分工，给下一班留一条带截止时间的消息。",
    "phrases": [
      [
        "morning shift",
        "早班"
      ],
      [
        "night shift",
        "夜班"
      ],
      [
        "check the list",
        "核对清单"
      ],
      [
        "send the report",
        "发送报告"
      ],
      [
        "by noon",
        "最迟中午"
      ]
    ],
    "example": "Please check the list by noon. — 请最迟在中午核对好清单。",
    "tip": "by 表示最晚完成时间。先交代动作，再加 by 和时间。与 at noon 指的中午那个时刻区分开。",
    "practice": {
      "listen": {
        "source": "I checked the list. Please send the report by noon.",
        "prompt": "接班同事还要做什么？",
        "options": [
          "核对清单",
          "发送报告",
          "修改班次"
        ],
        "answer": "发送报告"
      },
      "speak": {
        "prompt": "你是早班负责人，请同事最迟十点核对好清单。",
        "model": "Please check the list by ten.",
        "criteria": "说清动作、清单和最晚时间。"
      },
      "read": {
        "source": "Morning shift: check the list. Night shift: pack the orders. Sam: send the report.",
        "prompt": "夜班负责哪一项？",
        "options": [
          "发送报告",
          "核对清单",
          "打包订单"
        ],
        "answer": "打包订单"
      },
      "write": {
        "prompt": "用 Please 开头，留言请同事最迟中午发送报告。",
        "answers": [
          "Please send the report by noon.",
          "Please send the report by midday."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The report is ready. Please send it by ten and check the list by noon.",
        "prompt": "报告最迟几点发出？",
        "options": [
          "十点",
          "中午十二点",
          "下午两点"
        ],
        "answer": "十点"
      },
      "speak": {
        "prompt": "告诉夜班同事清单已核对，请他发送报告。",
        "model": "I checked the list. Please send the report.",
        "criteria": "区分已做的核对和待做的发送。"
      },
      "read": {
        "source": "Update: Jo is covering the morning shift for Lee. Pat is on the night shift.",
        "prompt": "谁代替 Lee 上早班？",
        "options": [
          "Pat",
          "Jo",
          "Lee"
        ],
        "answer": "Jo"
      },
      "write": {
        "prompt": "用 I will 开头，向组长确认你最迟十点会核对好清单。",
        "answers": [
          "I will check the list by ten.",
          "I will check the list by 10."
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-07-hotel",
    "title": "入住酒店和寄存行李",
    "goal": "听清入住与退房时间，向前台询问能否寄存行李。",
    "phrases": [
      [
        "check in",
        "办理入住"
      ],
      [
        "check out",
        "退房"
      ],
      [
        "luggage",
        "行李"
      ],
      [
        "front desk",
        "前台"
      ]
    ],
    "example": "Can I leave my luggage here? — 我可以把行李寄存在这里吗？",
    "tip": "check in 和 check out 表示两个不同的动作。用 before 或 after 说明寄存行李的时间。",
    "practice": {
      "listen": {
        "source": "You can check in at three. Until then, leave your luggage at the front desk.",
        "prompt": "房间几点可以入住？",
        "options": [
          "一点",
          "三点",
          "五点"
        ],
        "answer": "三点"
      },
      "speak": {
        "prompt": "你到早了，问前台能否在入住前寄存行李。",
        "model": "Can I leave my luggage here before I check in?",
        "criteria": "说到行李，明确是在入住之前，并提出请求。"
      },
      "read": {
        "source": "Breakfast: 7 to 9 am. Check out by 11 am. Rooms ready at 3 pm.",
        "prompt": "最迟几点退房？",
        "options": [
          "上午九点",
          "下午三点",
          "上午十一点"
        ],
        "answer": "上午十一点"
      },
      "write": {
        "prompt": "给酒店写一句“我能在三点入住吗”，用 Can I 和 check in。",
        "answers": [
          "Can I check in at three?",
          "Can I check in at 3?",
          "Can I check in at three o’clock?",
          "Can I check in at three o'clock?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Please check out by ten. You can leave your bags with us until six.",
        "prompt": "最晚几点取走寄存的行李？",
        "options": [
          "六点",
          "十点",
          "四点"
        ],
        "answer": "六点"
      },
      "speak": {
        "prompt": "你想多留一会儿，问前台能否中午退房。",
        "model": "Can I check out at noon?",
        "criteria": "询问退房时间，说清中午。"
      },
      "read": {
        "source": "After checkout, take bags to the luggage room next to the café. Collect your key deposit at the front desk.",
        "prompt": "退房后把行李送到哪里？",
        "options": [
          "前台",
          "行李房",
          "咖啡厅内"
        ],
        "answer": "行李房"
      },
      "write": {
        "prompt": "用 Can I leave my luggage 开头，问能否退房后在这里寄存行李。",
        "answers": [
          "Can I leave my luggage here after I check out?",
          "Can I leave my luggage here after checkout?",
          "Can I leave my luggage here after check-out?"
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-08-trains",
    "title": "看站台和换乘",
    "goal": "听懂站台变更，向工作人员确认在哪里换车。",
    "phrases": [
      [
        "platform",
        "站台"
      ],
      [
        "change trains",
        "换乘列车"
      ],
      [
        "direct train",
        "直达列车"
      ],
      [
        "airport",
        "机场"
      ]
    ],
    "example": "Where do I change trains? — 我在哪里换车？",
    "tip": "用 on 加站台号说明位置。问去某地是否直达，可以用 Is there a direct train to ...?",
    "practice": {
      "listen": {
        "source": "The airport train now leaves from platform six, not platform four.",
        "prompt": "去机场现在应到几号站台？",
        "options": [
          "四号",
          "五号",
          "六号"
        ],
        "answer": "六号"
      },
      "speak": {
        "prompt": "问工作人员有没有去机场的直达列车。",
        "model": "Is there a direct train to the airport?",
        "criteria": "提到机场，明确询问能否直达。"
      },
      "read": {
        "source": "City → Hill Road → Lake. For the airport, change trains at Hill Road.",
        "prompt": "去机场在哪里换乘？",
        "options": [
          "Hill Road",
          "City",
          "Lake"
        ],
        "answer": "Hill Road"
      },
      "write": {
        "prompt": "用 Where do I 开头，问在哪里换乘列车。",
        "answers": [
          "Where do I change trains?",
          "Where do I need to change trains?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "This train goes to the lake. For the airport, change trains at Central.",
        "prompt": "去机场要在哪一站换车？",
        "options": [
          "Lake",
          "Central",
          "Airport"
        ],
        "answer": "Central"
      },
      "speak": {
        "prompt": "朋友还在四号站台，告诉他去机场的列车在六号站台。",
        "model": "The airport train is on platform six.",
        "criteria": "明确列车目的地和新站台。"
      },
      "read": {
        "source": "Airport trains: 8:10 via Hill Road, change once. 8:25 direct. 8:40 via Central, change once.",
        "prompt": "不想换车，应搭哪一班？",
        "options": [
          "8:10",
          "8:40",
          "8:25"
        ],
        "answer": "8:25"
      },
      "write": {
        "prompt": "用 Meet me 开头，告诉朋友在四号站台碰面。",
        "answers": [
          "Meet me on platform four.",
          "Meet me on platform 4.",
          "Meet me at platform four.",
          "Meet me at platform 4."
        ]
      }
    }
  },
  {
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "en-09-lost",
    "title": "找回遗失物",
    "goal": "描述丢失的物品，听懂领取地点和所需证件。",
    "phrases": [
      [
        "lost and found",
        "失物招领处"
      ],
      [
        "wallet",
        "钱包"
      ],
      [
        "black",
        "黑色的"
      ],
      [
        "pick up",
        "领取"
      ]
    ],
    "example": "I lost a black wallet. — 我丢了一个黑色钱包。",
    "tip": "用 I lost 加颜色和物品说明丢了什么。代词 it 放在 pick 和 up 中间。",
    "practice": {
      "listen": {
        "source": "We found your wallet on the bus. You can pick it up at the station.",
        "prompt": "应该去哪里领钱包？",
        "options": [
          "公交车上",
          "车站",
          "酒店"
        ],
        "answer": "车站"
      },
      "speak": {
        "prompt": "向失物招领处说明你在公交车上丢了黑色钱包。",
        "model": "I lost a black wallet on the bus.",
        "criteria": "说清物品、颜色和遗失地点。"
      },
      "read": {
        "source": "Found: a black phone on the bus, a blue wallet at the café, a black wallet on the train.",
        "prompt": "黑色钱包是在哪里发现的？",
        "options": [
          "咖啡厅",
          "公交车上",
          "列车上"
        ],
        "answer": "列车上"
      },
      "write": {
        "prompt": "发消息询问在哪里领取它，用 Where can I 和 pick up。",
        "answers": [
          "Where can I pick it up?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Please bring your photo ID to collect the bag. You do not need a ticket.",
        "prompt": "领取包时需要带什么？",
        "options": [
          "带照片的身份证件",
          "车票",
          "购物小票"
        ],
        "answer": "带照片的身份证件"
      },
      "speak": {
        "prompt": "你已经找到钱包，问今天能否领取。",
        "model": "Can I pick up my wallet today?",
        "criteria": "提到钱包，明确问今天能否领取。"
      },
      "read": {
        "source": "Lost and found: weekdays 9 to 5, Saturday 10 to 2, closed Sunday.",
        "prompt": "周六几点关门？",
        "options": [
          "下午五点",
          "下午两点",
          "上午十点"
        ],
        "answer": "下午两点"
      },
      "write": {
        "prompt": "用 I lost 开头，发消息说你在列车上丢了一个蓝色的包。",
        "answers": [
          "I lost a blue bag on the train.",
          "I lost my blue bag on the train."
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-01",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · iː ɪ e æ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "iː",
        "英式教学音标 · sheep"
      ],
      [
        "ɪ",
        "英式教学音标 · ship"
      ],
      [
        "e",
        "英式教学音标 · bed"
      ],
      [
        "æ",
        "英式教学音标 · cat"
      ]
    ],
    "example": "iː sheep · ɪ ship · e bed · æ cat",
    "exampleAudio": "sheep, ship, bed, cat",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "sheep",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "iː",
          "ɪ",
          "e",
          "æ"
        ],
        "answer": "iː"
      },
      "read": {
        "source": "ship",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "iː",
          "ɪ",
          "e",
          "æ"
        ],
        "answer": "ɪ"
      },
      "speak": {
        "prompt": "读出 sheep、ship",
        "model": "sheep、ship",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ship 配对的英式教学音标。",
        "answers": [
          "ɪ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ship",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "iː",
          "ɪ",
          "e",
          "æ"
        ],
        "answer": "ɪ"
      },
      "read": {
        "source": "bed",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "iː",
          "ɪ",
          "e",
          "æ"
        ],
        "answer": "e"
      },
      "speak": {
        "prompt": "读出 ship、bed",
        "model": "ship、bed",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 bed 配对的英式教学音标。",
        "answers": [
          "e"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-02",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · ɑː ɒ ɔː ʊ uː",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ɑː",
        "英式教学音标 · father"
      ],
      [
        "ɒ",
        "英式教学音标 · hot"
      ],
      [
        "ɔː",
        "英式教学音标 · law"
      ],
      [
        "ʊ",
        "英式教学音标 · foot"
      ],
      [
        "uː",
        "英式教学音标 · food"
      ]
    ],
    "example": "ɑː father · ɒ hot · ɔː law · ʊ foot · uː food",
    "exampleAudio": "father, hot, law, foot, food",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "father",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ɑː",
          "ɒ",
          "ɔː",
          "ʊ",
          "uː"
        ],
        "answer": "ɑː"
      },
      "read": {
        "source": "hot",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "ɑː",
          "ɒ",
          "ɔː",
          "ʊ",
          "uː"
        ],
        "answer": "ɒ"
      },
      "speak": {
        "prompt": "读出 father、hot",
        "model": "father、hot",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 hot 配对的英式教学音标。",
        "answers": [
          "ɒ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "hot",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ɑː",
          "ɒ",
          "ɔː",
          "ʊ",
          "uː"
        ],
        "answer": "ɒ"
      },
      "read": {
        "source": "law",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "ɑː",
          "ɒ",
          "ɔː",
          "ʊ",
          "uː"
        ],
        "answer": "ɔː"
      },
      "speak": {
        "prompt": "读出 hot、law",
        "model": "hot、law",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 law 配对的英式教学音标。",
        "answers": [
          "ɔː"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-03",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · ʌ ɜː ə",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ʌ",
        "英式教学音标 · cup"
      ],
      [
        "ɜː",
        "英式教学音标 · bird"
      ],
      [
        "ə",
        "英式教学音标 · about"
      ]
    ],
    "example": "ʌ cup · ɜː bird · ə about",
    "exampleAudio": "cup, bird, about",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "cup",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ʌ",
          "ɜː",
          "ə"
        ],
        "answer": "ʌ"
      },
      "read": {
        "source": "bird",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "ʌ",
          "ɜː",
          "ə"
        ],
        "answer": "ɜː"
      },
      "speak": {
        "prompt": "读出 cup、bird",
        "model": "cup、bird",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 bird 配对的英式教学音标。",
        "answers": [
          "ɜː"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "bird",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ʌ",
          "ɜː",
          "ə"
        ],
        "answer": "ɜː"
      },
      "read": {
        "source": "about",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "ʌ",
          "ɜː",
          "ə"
        ],
        "answer": "ə"
      },
      "speak": {
        "prompt": "读出 bird、about",
        "model": "bird、about",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 about 配对的英式教学音标。",
        "answers": [
          "ə"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-04",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · eɪ aɪ ɔɪ əʊ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "eɪ",
        "英式教学音标 · day"
      ],
      [
        "aɪ",
        "英式教学音标 · time"
      ],
      [
        "ɔɪ",
        "英式教学音标 · boy"
      ],
      [
        "əʊ",
        "英式教学音标 · go"
      ]
    ],
    "example": "eɪ day · aɪ time · ɔɪ boy · əʊ go",
    "exampleAudio": "day, time, boy, go",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "day",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "eɪ",
          "aɪ",
          "ɔɪ",
          "əʊ"
        ],
        "answer": "eɪ"
      },
      "read": {
        "source": "time",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "eɪ",
          "aɪ",
          "ɔɪ",
          "əʊ"
        ],
        "answer": "aɪ"
      },
      "speak": {
        "prompt": "读出 day、time",
        "model": "day、time",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 time 配对的英式教学音标。",
        "answers": [
          "aɪ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "time",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "eɪ",
          "aɪ",
          "ɔɪ",
          "əʊ"
        ],
        "answer": "aɪ"
      },
      "read": {
        "source": "boy",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "eɪ",
          "aɪ",
          "ɔɪ",
          "əʊ"
        ],
        "answer": "ɔɪ"
      },
      "speak": {
        "prompt": "读出 time、boy",
        "model": "time、boy",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 boy 配对的英式教学音标。",
        "answers": [
          "ɔɪ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-05",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · aʊ ɪə eə ʊə",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "aʊ",
        "英式教学音标 · now"
      ],
      [
        "ɪə",
        "英式教学音标 · near"
      ],
      [
        "eə",
        "英式教学音标 · hair"
      ],
      [
        "ʊə",
        "英式教学音标 · tour"
      ]
    ],
    "example": "aʊ now · ɪə near · eə hair · ʊə tour",
    "exampleAudio": "now, near, hair, tour",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "now",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "aʊ",
          "ɪə",
          "eə",
          "ʊə"
        ],
        "answer": "aʊ"
      },
      "read": {
        "source": "near",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "aʊ",
          "ɪə",
          "eə",
          "ʊə"
        ],
        "answer": "ɪə"
      },
      "speak": {
        "prompt": "读出 now、near",
        "model": "now、near",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 near 配对的英式教学音标。",
        "answers": [
          "ɪə"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "near",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "aʊ",
          "ɪə",
          "eə",
          "ʊə"
        ],
        "answer": "ɪə"
      },
      "read": {
        "source": "hair",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "aʊ",
          "ɪə",
          "eə",
          "ʊə"
        ],
        "answer": "eə"
      },
      "speak": {
        "prompt": "读出 near、hair",
        "model": "near、hair",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 hair 配对的英式教学音标。",
        "answers": [
          "eə"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-06",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · p b t d",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "p",
        "英式教学音标 · pen"
      ],
      [
        "b",
        "英式教学音标 · bag"
      ],
      [
        "t",
        "英式教学音标 · tea"
      ],
      [
        "d",
        "英式教学音标 · dog"
      ]
    ],
    "example": "p pen · b bag · t tea · d dog",
    "exampleAudio": "pen, bag, tea, dog",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "pen",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "p",
          "b",
          "t",
          "d"
        ],
        "answer": "p"
      },
      "read": {
        "source": "bag",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "p",
          "b",
          "t",
          "d"
        ],
        "answer": "b"
      },
      "speak": {
        "prompt": "读出 pen、bag",
        "model": "pen、bag",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 bag 配对的英式教学音标。",
        "answers": [
          "b"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "bag",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "p",
          "b",
          "t",
          "d"
        ],
        "answer": "b"
      },
      "read": {
        "source": "tea",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "p",
          "b",
          "t",
          "d"
        ],
        "answer": "t"
      },
      "speak": {
        "prompt": "读出 bag、tea",
        "model": "bag、tea",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 tea 配对的英式教学音标。",
        "answers": [
          "t"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-07",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · k ɡ f v",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "k",
        "英式教学音标 · key"
      ],
      [
        "ɡ",
        "英式教学音标 · go"
      ],
      [
        "f",
        "英式教学音标 · fan"
      ],
      [
        "v",
        "英式教学音标 · van"
      ]
    ],
    "example": "k key · ɡ go · f fan · v van",
    "exampleAudio": "key, go, fan, van",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "key",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "k",
          "ɡ",
          "f",
          "v"
        ],
        "answer": "k"
      },
      "read": {
        "source": "go",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "k",
          "ɡ",
          "f",
          "v"
        ],
        "answer": "ɡ"
      },
      "speak": {
        "prompt": "读出 key、go",
        "model": "key、go",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 go 配对的英式教学音标。",
        "answers": [
          "ɡ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "go",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "k",
          "ɡ",
          "f",
          "v"
        ],
        "answer": "ɡ"
      },
      "read": {
        "source": "fan",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "k",
          "ɡ",
          "f",
          "v"
        ],
        "answer": "f"
      },
      "speak": {
        "prompt": "读出 go、fan",
        "model": "go、fan",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 fan 配对的英式教学音标。",
        "answers": [
          "f"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-08",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · θ ð s z",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "θ",
        "英式教学音标 · thin"
      ],
      [
        "ð",
        "英式教学音标 · this"
      ],
      [
        "s",
        "英式教学音标 · see"
      ],
      [
        "z",
        "英式教学音标 · zoo"
      ]
    ],
    "example": "θ thin · ð this · s see · z zoo",
    "exampleAudio": "thin, this, see, zoo",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "thin",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "θ",
          "ð",
          "s",
          "z"
        ],
        "answer": "θ"
      },
      "read": {
        "source": "this",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "θ",
          "ð",
          "s",
          "z"
        ],
        "answer": "ð"
      },
      "speak": {
        "prompt": "读出 thin、this",
        "model": "thin、this",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 this 配对的英式教学音标。",
        "answers": [
          "ð"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "this",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "θ",
          "ð",
          "s",
          "z"
        ],
        "answer": "ð"
      },
      "read": {
        "source": "see",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "θ",
          "ð",
          "s",
          "z"
        ],
        "answer": "s"
      },
      "speak": {
        "prompt": "读出 this、see",
        "model": "this、see",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 see 配对的英式教学音标。",
        "answers": [
          "s"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-09",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · ʃ ʒ h",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ʃ",
        "英式教学音标 · shoe"
      ],
      [
        "ʒ",
        "英式教学音标 · vision"
      ],
      [
        "h",
        "英式教学音标 · hat"
      ]
    ],
    "example": "ʃ shoe · ʒ vision · h hat",
    "exampleAudio": "shoe, vision, hat",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "shoe",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ʃ",
          "ʒ",
          "h"
        ],
        "answer": "ʃ"
      },
      "read": {
        "source": "vision",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "ʃ",
          "ʒ",
          "h"
        ],
        "answer": "ʒ"
      },
      "speak": {
        "prompt": "读出 shoe、vision",
        "model": "shoe、vision",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 vision 配对的英式教学音标。",
        "answers": [
          "ʒ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "vision",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ʃ",
          "ʒ",
          "h"
        ],
        "answer": "ʒ"
      },
      "read": {
        "source": "hat",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "ʃ",
          "ʒ",
          "h"
        ],
        "answer": "h"
      },
      "speak": {
        "prompt": "读出 vision、hat",
        "model": "vision、hat",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 hat 配对的英式教学音标。",
        "answers": [
          "h"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-10",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · tʃ dʒ m n ŋ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "tʃ",
        "英式教学音标 · chair"
      ],
      [
        "dʒ",
        "英式教学音标 · jam"
      ],
      [
        "m",
        "英式教学音标 · man"
      ],
      [
        "n",
        "英式教学音标 · net"
      ],
      [
        "ŋ",
        "英式教学音标 · sing"
      ]
    ],
    "example": "tʃ chair · dʒ jam · m man · n net · ŋ sing",
    "exampleAudio": "chair, jam, man, net, sing",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "chair",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "tʃ",
          "dʒ",
          "m",
          "n",
          "ŋ"
        ],
        "answer": "tʃ"
      },
      "read": {
        "source": "jam",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "tʃ",
          "dʒ",
          "m",
          "n",
          "ŋ"
        ],
        "answer": "dʒ"
      },
      "speak": {
        "prompt": "读出 chair、jam",
        "model": "chair、jam",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 jam 配对的英式教学音标。",
        "answers": [
          "dʒ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "jam",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "tʃ",
          "dʒ",
          "m",
          "n",
          "ŋ"
        ],
        "answer": "dʒ"
      },
      "read": {
        "source": "man",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "tʃ",
          "dʒ",
          "m",
          "n",
          "ŋ"
        ],
        "answer": "m"
      },
      "speak": {
        "prompt": "读出 jam、man",
        "model": "jam、man",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 man 配对的英式教学音标。",
        "answers": [
          "m"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-10-ipa-11",
    "lang": "en",
    "track": "ipa",
    "level": "零基础",
    "title": "英式教学音标 · l r j w",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "l",
        "英式教学音标 · leaf"
      ],
      [
        "r",
        "英式教学音标 · red"
      ],
      [
        "j",
        "英式教学音标 · yes"
      ],
      [
        "w",
        "英式教学音标 · wet"
      ]
    ],
    "example": "l leaf · r red · j yes · w wet",
    "exampleAudio": "leaf, red, yes, wet",
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。",
    "practice": {
      "listen": {
        "source": "leaf",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "l",
          "r",
          "j",
          "w"
        ],
        "answer": "l"
      },
      "read": {
        "source": "red",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "l",
          "r",
          "j",
          "w"
        ],
        "answer": "r"
      },
      "speak": {
        "prompt": "读出 leaf、red",
        "model": "leaf、red",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 red 配对的英式教学音标。",
        "answers": [
          "r"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "red",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "l",
          "r",
          "j",
          "w"
        ],
        "answer": "r"
      },
      "read": {
        "source": "yes",
        "prompt": "选出与材料配对的 目标音标。",
        "options": [
          "l",
          "r",
          "j",
          "w"
        ],
        "answer": "j"
      },
      "speak": {
        "prompt": "读出 red、yes",
        "model": "red、yes",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 yes 配对的英式教学音标。",
        "answers": [
          "j"
        ]
      }
    }
  },
  {
    "id": "en-11-intro",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "my name is",
        "我的名字是"
      ],
      [
        "from",
        "来自"
      ],
      [
        "nice to meet you",
        "很高兴认识你"
      ]
    ],
    "example": "My name is Kim. I'm from Seoul. — 我叫金，来自首尔。",
    "title": "初次见面",
    "goal": "辨认家乡和称呼，给新同学介绍自己。",
    "tip": "I'm from 表示来自哪里，I live in 表示现在住在哪里。把例句换成自己的名字和家乡，脱稿说，再手写。说自己和同伴来自同一地方时把 I'm 换成 We're。",
    "practice": {
      "listen": {
        "source": "I'm Ben. I'm from London, but I live in Paris.",
        "prompt": "Ben 来自哪里？",
        "options": [
          "巴黎",
          "伦敦",
          "罗马"
        ],
        "answer": "伦敦"
      },
      "speak": {
        "prompt": "你是 Sam，向新同学问好、报名字并表示很高兴认识对方。",
        "model": "Hi, I'm Sam. Nice to meet you.",
        "criteria": "听得出问候、名字和见面的喜悦。"
      },
      "read": {
        "source": "Hi! I'm Lee. I'm from Seoul. I live in Rome now.",
        "prompt": "Lee 现在住在哪里？",
        "options": [
          "罗马",
          "首尔",
          "伦敦"
        ],
        "answer": "罗马"
      },
      "write": {
        "prompt": "给同学打字介绍你来自北京，用第一人称和 from。",
        "answers": [
          "I'm from Beijing.",
          "I am from Beijing.",
          "I’m from Beijing."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "My name is Susan. Please call me Sue.",
        "prompt": "对方希望怎么称呼她？",
        "options": [
          "Susan",
          "Sam",
          "Sue"
        ],
        "answer": "Sue"
      },
      "speak": {
        "prompt": "告诉同桌你来自伦敦，再反问对方来自哪里。",
        "model": "I'm from London. How about you?",
        "criteria": "说出伦敦，并给对方回答的机会。"
      },
      "read": {
        "source": "Sam and I live in London. We're both from Paris.",
        "prompt": "两人都来自哪里？",
        "options": [
          "伦敦",
          "巴黎",
          "首尔"
        ],
        "answer": "巴黎"
      },
      "write": {
        "prompt": "代表你和同伴给小组发消息，用 we 和 from 写你们来自东京。",
        "answers": [
          "We're from Tokyo.",
          "We are from Tokyo.",
          "We’re from Tokyo."
        ]
      }
    }
  },
  {
    "id": "en-12-repeat",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "again",
        "再一次"
      ],
      [
        "slowly",
        "慢慢地"
      ],
      [
        "room number",
        "房间号"
      ]
    ],
    "example": "Could you say that again? — 能再说一遍吗？",
    "title": "没听清时请求重复",
    "goal": "分辨易混数字，请对方重复或放慢语速。",
    "tip": "Could you 后接动词原形。say that again 是再说一次，speak more slowly 是放慢语速。试着把 say 换成 repeat，去掉多余的 again，再手写请求。",
    "practice": {
      "listen": {
        "source": "Room thirteen, not thirty. That's one three.",
        "prompt": "最终确认的房间号是多少？",
        "options": [
          "30",
          "13",
          "31"
        ],
        "answer": "13"
      },
      "speak": {
        "prompt": "向前台请求再说一次房间号。",
        "model": "Could you say the room number again?",
        "criteria": "明确说出房间号这个对象和重复请求。"
      },
      "read": {
        "source": "The class is in room 14. Room 40 is for lunch.",
        "prompt": "上课去几号房？",
        "options": [
          "40",
          "41",
          "14"
        ],
        "answer": "14"
      },
      "write": {
        "prompt": "给前台打字请求重复房间号。用 Could you、repeat 和 the room number。",
        "answers": [
          "Could you repeat the room number?",
          "Could you please repeat the room number?",
          "Could you repeat the room number, please?",
          "Could you repeat the room number please?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "We were in room sixteen. Now we're in room sixty.",
        "prompt": "现在在哪个房间？",
        "options": [
          "60",
          "16",
          "6"
        ],
        "answer": "60"
      },
      "speak": {
        "prompt": "电话里对方说得太快，请礼貌地让对方放慢语速。",
        "model": "Could you speak more slowly, please?",
        "criteria": "要求放慢语速，语气礼貌。"
      },
      "read": {
        "source": "Send the code by text. Don't call. The room number is already on my card.",
        "prompt": "对方要你发什么？",
        "options": [
          "房间号",
          "代码",
          "电话号码"
        ],
        "answer": "代码"
      },
      "write": {
        "prompt": "给同伴打字，请他发代码。用 Could you、send me 和 the code。",
        "answers": [
          "Could you send me the code?",
          "Could you please send me the code?",
          "Could you send me the code, please?",
          "Could you send me the code please?"
        ]
      }
    }
  },
  {
    "id": "en-13-late",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "late",
        "迟到的"
      ],
      [
        "traffic",
        "路上的车流"
      ],
      [
        "on my way",
        "在路上"
      ]
    ],
    "example": "I'll be ten minutes late. — 我会迟到十分钟。",
    "title": "报告迟到",
    "goal": "区分迟到时长与抵达时刻，通知等候的人。",
    "tip": "I'll be late 表示会迟到，时长放在 late 前。I'll be there at five 表示五点到。把十分钟改成一分钟，先说再写，注意用 one minute。",
    "practice": {
      "listen": {
        "source": "The bus is late. I'll be there at five fifteen.",
        "prompt": "说话人预计几点到？",
        "options": [
          "5:50",
          "5:00",
          "5:15"
        ],
        "answer": "5:15"
      },
      "speak": {
        "prompt": "向等你的朋友道歉并说会晚五分钟。",
        "model": "Sorry, I'll be five minutes late.",
        "criteria": "有歉意，迟到时长准确。"
      },
      "read": {
        "source": "Meet at six. I'm running ten minutes late. Please wait by the door.",
        "prompt": "对方要你在哪里等？",
        "options": [
          "门口",
          "车站",
          "店内"
        ],
        "answer": "门口"
      },
      "write": {
        "prompt": "发消息给朋友，用 I'll be 和 late 写会迟到十五分钟，数字拼成英文。",
        "answers": [
          "I'll be fifteen minutes late.",
          "I will be fifteen minutes late.",
          "I’ll be fifteen minutes late."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I'm stuck in traffic. Please start without me.",
        "prompt": "对方建议怎么做？",
        "options": [
          "先开始",
          "去接他",
          "等他到"
        ],
        "answer": "先开始"
      },
      "speak": {
        "prompt": "告诉朋友你在路上，提议六点见面。",
        "model": "I'm on my way. Can we meet at six?",
        "criteria": "说明正在赶来，并询问六点是否合适。"
      },
      "read": {
        "source": "I'll be there at seven. Please order at six thirty.",
        "prompt": "对方何时到？",
        "options": [
          "6:30",
          "7:00",
          "7:30"
        ],
        "answer": "7:00"
      },
      "write": {
        "prompt": "用 I'll be there 和 at 给朋友写你八点到，数字拼成英文。",
        "answers": [
          "I'll be there at eight.",
          "I will be there at eight.",
          "I’ll be there at eight.",
          "I'll be there at eight o'clock."
        ]
      }
    }
  },
  {
    "id": "en-14-facilities",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "elevator",
        "电梯"
      ],
      [
        "stairs",
        "楼梯"
      ],
      [
        "next to",
        "紧挨着"
      ]
    ],
    "example": "Is there an elevator here? — 这里有电梯吗？",
    "title": "找电梯和楼梯",
    "goal": "听清设施位置，询问附近有没有电梯或楼梯。",
    "tip": "问有没有一部电梯用 Is there an elevator? 问楼梯用 Are there any stairs? 把 elevator 换成 exit，再把一个出口改成两个出口，分别说和写。",
    "practice": {
      "listen": {
        "source": "The elevator is next to the bank. The stairs are near the exit.",
        "prompt": "电梯紧挨着哪里？",
        "options": [
          "出口",
          "银行",
          "咖啡馆"
        ],
        "answer": "银行"
      },
      "speak": {
        "prompt": "向工作人员询问出口附近有没有电梯。",
        "model": "Is there an elevator near the exit?",
        "criteria": "问的是有没有电梯，限定出口附近。"
      },
      "read": {
        "source": "Map update: The stairs are next to the shop. The elevator is opposite the shop.",
        "prompt": "商店紧挨着什么？",
        "options": [
          "楼梯",
          "电梯",
          "出口"
        ],
        "answer": "楼梯"
      },
      "write": {
        "prompt": "给同伴发消息，问这里有没有出口，用 Is there、an exit 和 here。",
        "answers": [
          "Is there an exit here?",
          "Is there an exit here, please?",
          "Is there an exit here please?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "There are two exits by the cafe and one by the bank.",
        "prompt": "咖啡馆旁有几个出口？",
        "options": [
          "一个",
          "三个",
          "两个"
        ],
        "answer": "两个"
      },
      "speak": {
        "prompt": "问工作人员咖啡馆附近有没有楼梯。",
        "model": "Are there any stairs near the cafe?",
        "criteria": "用复数提问，说清咖啡馆附近。"
      },
      "read": {
        "source": "West hall: one elevator and two exits. East hall: two elevators and one exit.",
        "prompt": "哪个大厅有两部电梯？",
        "options": [
          "西厅",
          "东厅",
          "两边都有"
        ],
        "answer": "东厅"
      },
      "write": {
        "prompt": "给同伴发消息，问这里是否有两个出口。用 Are there、two 或 2 和 here。",
        "answers": [
          "Are there two exits here?",
          "Are there 2 exits here?"
        ]
      }
    }
  },
  {
    "id": "en-15-stock",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "in stock",
        "有货"
      ],
      [
        "sold out",
        "售罄"
      ],
      [
        "milk",
        "牛奶"
      ]
    ],
    "example": "Do you have any milk? — 你们有牛奶吗？",
    "title": "确认库存和替代品",
    "goal": "询问是否有货，缺货时改买指定数量的饮品。",
    "tip": "问还有没有时可以说 any milk 或 any eggs。milk 通常不加 s，数瓶数时把 bottle 变复数。把一瓶牛奶改成两瓶，先说再写。",
    "practice": {
      "listen": {
        "source": "We have milk and bread, but the eggs are sold out.",
        "prompt": "什么卖完了？",
        "options": [
          "牛奶",
          "面包",
          "鸡蛋"
        ],
        "answer": "鸡蛋"
      },
      "speak": {
        "prompt": "询问店员鸡蛋是否有货，用 in stock。",
        "model": "Do you have any eggs in stock?",
        "criteria": "明确提到鸡蛋，并询问库存。"
      },
      "read": {
        "source": "Today: Milk is sold out. Bread is back in stock. Eggs arrive tomorrow.",
        "prompt": "今天可以买到什么？",
        "options": [
          "鸡蛋",
          "面包",
          "牛奶"
        ],
        "answer": "面包"
      },
      "write": {
        "prompt": "给店员发消息问还有没有面包，用 Do you have 和 any bread。",
        "answers": [
          "Do you have any bread?",
          "Do you have any bread left?",
          "Do you have any bread in stock?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The milk is sold out. We still have two bottles of juice.",
        "prompt": "还剩多少果汁？",
        "options": [
          "两瓶",
          "一瓶",
          "三瓶"
        ],
        "answer": "两瓶"
      },
      "speak": {
        "prompt": "牛奶卖完了，问能否改买两瓶果汁。",
        "model": "Can I get two bottles of juice instead?",
        "criteria": "提出替代方案，饮料和瓶数准确。"
      },
      "read": {
        "source": "Order change: Replace one bottle of milk with three bottles of water. Keep the bread.",
        "prompt": "改完后要几瓶水？",
        "options": [
          "一瓶",
          "两瓶",
          "三瓶"
        ],
        "answer": "三瓶"
      },
      "write": {
        "prompt": "给店员留言，请给你两瓶水。用 Can I get、two bottles of water，结尾加 please。",
        "answers": [
          "Can I get two bottles of water, please?",
          "Can I get two bottles of water please?"
        ]
      }
    }
  },
  {
    "id": "en-16-delivery",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "package",
        "包裹"
      ],
      [
        "front door",
        "正门"
      ],
      [
        "doorbell",
        "门铃"
      ]
    ],
    "example": "Please leave the package by the front door. — 请把包裹放在正门旁。",
    "title": "给快递员留言",
    "goal": "听懂送货指示，交代放置位置和不要做的事。",
    "tip": "Please 后接动词原形，否定请求在动词前加 don't。对比 Please call me 和 Please don't call me。把打电话换成按门铃（ring the doorbell），先说再写。",
    "practice": {
      "listen": {
        "source": "Please use the side door. The front door is locked.",
        "prompt": "送货员应走哪扇门？",
        "options": [
          "正门",
          "侧门",
          "后门"
        ],
        "answer": "侧门"
      },
      "speak": {
        "prompt": "请快递员把包裹放在侧门旁。",
        "model": "Please leave the package by the side door.",
        "criteria": "说明包裹、位置和请求。"
      },
      "read": {
        "source": "Delivery note: Leave the box by the back door. Use the front door for letters only.",
        "prompt": "箱子应该放在哪儿？",
        "options": [
          "后门旁",
          "正门旁",
          "侧门旁"
        ],
        "answer": "后门旁"
      },
      "write": {
        "prompt": "请快递员按门铃。用 please 和 ring the doorbell，写一句肯定请求。",
        "answers": [
          "Please ring the doorbell.",
          "Ring the doorbell, please.",
          "Ring the doorbell please."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Don't ring the doorbell. Please text me when you arrive.",
        "prompt": "到达后该怎么通知对方？",
        "options": [
          "打电话",
          "按门铃",
          "发短信"
        ],
        "answer": "发短信"
      },
      "speak": {
        "prompt": "请快递员不要打电话，改发短信。",
        "model": "Please don't call. Just text me.",
        "criteria": "清楚说出禁止项和替代方式。"
      },
      "read": {
        "source": "Please knock. Do not ring the doorbell. My phone is off.",
        "prompt": "收件人希望怎么提醒他？",
        "options": [
          "按门铃",
          "敲门",
          "打电话"
        ],
        "answer": "敲门"
      },
      "write": {
        "prompt": "请快递员不要按门铃。用 please、don't 或 do not 和 ring the doorbell。",
        "answers": [
          "Please don't ring the doorbell.",
          "Please do not ring the doorbell.",
          "Please don’t ring the doorbell.",
          "Don't ring the doorbell, please.",
          "Do not ring the doorbell, please."
        ]
      }
    }
  },
  {
    "id": "en-17-hours",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "查询营业时间",
    "goal": "听清开关门时间，按不同日期安排到店。",
    "phrases": [
      [
        "open",
        "开门"
      ],
      [
        "close",
        "关门"
      ]
    ],
    "example": "What time do you close? — 你们几点关门？",
    "tip": "问店家用 do you，问一家店用 does the shop，后面都接动词原形。把关门改成开门再提问。",
    "practice": {
      "listen": {
        "source": "We open at nine and close at five on weekdays.",
        "prompt": "工作日几点关门？",
        "options": [
          "九点",
          "五点",
          "六点"
        ],
        "answer": "五点"
      },
      "speak": {
        "prompt": "向店员询问周日几点开门。",
        "model": "What time do you open on Sundays?",
        "criteria": "问的是开门，指明周日。"
      },
      "read": {
        "source": "Cafe hours: Monday to Friday, 8 to 4. Saturday, 11 to 3.",
        "prompt": "周六几点开门？",
        "options": [
          "十一点",
          "八点",
          "三点"
        ],
        "answer": "十一点"
      },
      "write": {
        "prompt": "用 What time 和 do you 问店员今天几点关门。",
        "answers": [
          "What time do you close today?",
          "What time do you close today, please?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "On Saturday we open at ten, one hour later than usual.",
        "prompt": "周六几点开门？",
        "options": [
          "九点",
          "十一点",
          "十点"
        ],
        "answer": "十点"
      },
      "speak": {
        "prompt": "向朋友询问书店今天几点关门。",
        "model": "What time does the bookstore close today?",
        "criteria": "问书店关门时间，说明今天。"
      },
      "read": {
        "source": "Library notice: The doors close at six. The desk closes at five.",
        "prompt": "服务台几点关闭？",
        "options": [
          "六点",
          "五点",
          "七点"
        ],
        "answer": "五点"
      },
      "write": {
        "prompt": "用 What time 和 the shop 问朋友商店几点开门。",
        "answers": [
          "What time does the shop open?",
          "What time does the shop open, please?"
        ]
      }
    }
  },
  {
    "id": "en-18-payment",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "结账和收据",
    "goal": "确认可用的支付方式，说明选择并索要收据。",
    "phrases": [
      [
        "cash",
        "现金"
      ],
      [
        "receipt",
        "收据"
      ]
    ],
    "example": "Can I pay by card? — 可以刷卡吗？",
    "tip": "刷卡说 by card，付现金说 in cash。用 Can I 询问，再用 I'll 表达决定。",
    "practice": {
      "listen": {
        "source": "We take cards and cash, but not checks.",
        "prompt": "哪种方式不能用？",
        "options": [
          "现金",
          "银行卡",
          "支票"
        ],
        "answer": "支票"
      },
      "speak": {
        "prompt": "问收银员能否付现金。",
        "model": "Can I pay in cash?",
        "criteria": "提出疑问，明确现金。"
      },
      "read": {
        "source": "Self checkout: cards only. For cash, go to desk two.",
        "prompt": "现金结账去哪儿？",
        "options": [
          "二号柜台",
          "自助机",
          "一号柜台"
        ],
        "answer": "二号柜台"
      },
      "write": {
        "prompt": "问店员这里能否付现金。用 Can I 开头，写出“这里”。",
        "answers": [
          "Can I pay in cash here?",
          "Can I pay cash here?",
          "Can I pay in cash here, please?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The card reader is down. Please pay in cash today.",
        "prompt": "今天应怎么付？",
        "options": [
          "现金",
          "刷卡",
          "支票"
        ],
        "answer": "现金"
      },
      "speak": {
        "prompt": "告诉收银员你付现金，并要一张收据。",
        "model": "I'll pay in cash. Can I have a receipt?",
        "criteria": "说出支付方式和收据请求。"
      },
      "read": {
        "source": "Choose a receipt: email or paper. Paper receipts print at desk three.",
        "prompt": "在哪里打印纸质收据？",
        "options": [
          "一号柜台",
          "二号柜台",
          "三号柜台"
        ],
        "answer": "三号柜台"
      },
      "write": {
        "prompt": "告诉店员你决定刷卡付款。用 I will 或缩写，支付方式用 by。",
        "answers": [
          "I will pay by card.",
          "I'll pay by card.",
          "I’ll pay by card."
        ]
      }
    }
  },
  {
    "id": "en-19-meal",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "调整餐点配料",
    "goal": "区分去掉和加量，替同伴改餐。",
    "phrases": [
      [
        "onions",
        "洋葱"
      ],
      [
        "without",
        "不加"
      ]
    ],
    "example": "I'd like a burger without onions. — 我想要一个不加洋葱的汉堡。",
    "tip": "without 表示不要，extra 表示多加。把洋葱换成奶酪 cheese，再分别提出两种相反要求。",
    "practice": {
      "listen": {
        "source": "One sandwich without cheese and one with extra onions.",
        "prompt": "第一份三明治不要什么？",
        "options": [
          "奶酪",
          "洋葱",
          "番茄"
        ],
        "answer": "奶酪"
      },
      "speak": {
        "prompt": "向店员要一个多加奶酪的汉堡。",
        "model": "I'd like a burger with extra cheese.",
        "criteria": "说清汉堡、奶酪和加量。"
      },
      "read": {
        "source": "Order A: no onions. Order B: extra cheese. Order C: no cheese.",
        "prompt": "谁不要奶酪？",
        "options": [
          "A",
          "B",
          "C"
        ],
        "answer": "C"
      },
      "write": {
        "prompt": "给店家写不要洋葱的简短备注。用 No 开头，礼貌收尾。",
        "answers": [
          "No onions, please.",
          "No onions please."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Keep the cheese, but leave out the onions and tomatoes.",
        "prompt": "哪样保留？",
        "options": [
          "洋葱",
          "奶酪",
          "番茄"
        ],
        "answer": "奶酪"
      },
      "speak": {
        "prompt": "点一份不加番茄的三明治。",
        "model": "Can I get a sandwich without tomatoes?",
        "criteria": "点明三明治和去掉番茄。"
      },
      "read": {
        "source": "Sam wants extra onions. Lee wants extra tomatoes. Both want cheese.",
        "prompt": "谁要多加洋葱？",
        "options": [
          "Sam",
          "Lee",
          "两人"
        ],
        "answer": "Sam"
      },
      "write": {
        "prompt": "写多加洋葱的简短备注。用 Extra 开头，礼貌收尾。",
        "answers": [
          "Extra onions, please.",
          "Extra onions please."
        ]
      }
    }
  },
  {
    "id": "en-20-borrow",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "借用与归还",
    "goal": "分清谁把物品借给谁，约定归还时间。",
    "phrases": [
      [
        "borrow",
        "借入"
      ],
      [
        "lend",
        "借出"
      ]
    ],
    "example": "Can I borrow your pen? — 我能借用你的笔吗？",
    "tip": "借入用 I borrow，借出用 you lend me。把 pen 换成 charger，用两种视角提问。",
    "practice": {
      "listen": {
        "source": "Sam, can I borrow your charger? I'll bring it back at noon.",
        "prompt": "对方什么时候归还？",
        "options": [
          "早上",
          "中午",
          "晚上"
        ],
        "answer": "中午"
      },
      "speak": {
        "prompt": "向同学借一把伞，并承诺明天还。",
        "model": "Can I borrow your umbrella? I'll return it tomorrow.",
        "criteria": "借伞并承诺明天归还。"
      },
      "read": {
        "source": "Mia lent her book to Leo. Sam lent Leo a pen.",
        "prompt": "书是谁借出的？",
        "options": [
          "Leo",
          "Sam",
          "Mia"
        ],
        "answer": "Mia"
      },
      "write": {
        "prompt": "问同伴能否借用他的手机。用 Can I 和 borrow，手机用 phone。",
        "answers": [
          "Can I borrow your phone?",
          "Can I borrow your phone, please?",
          "Can I please borrow your phone?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I can lend you a pen, but I need my ruler today.",
        "prompt": "说话人愿意借出什么？",
        "options": [
          "笔",
          "尺子",
          "书"
        ],
        "answer": "笔"
      },
      "speak": {
        "prompt": "问同伴能否把他的书借给你，用 lend。",
        "model": "Could you lend me your book?",
        "criteria": "明确对方借出，自己借入，物品是书。"
      },
      "read": {
        "source": "Please return the pen on Friday and the book on Monday.",
        "prompt": "哪天还书？",
        "options": [
          "周五",
          "周一",
          "周二"
        ],
        "answer": "周一"
      },
      "write": {
        "prompt": "问同伴能否把他的伞借给你。用 Can you 和 lend。",
        "answers": [
          "Can you lend me your umbrella?",
          "Can you please lend me your umbrella?"
        ]
      }
    }
  },
  {
    "id": "en-21-tickets",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "取票与入场",
    "goal": "听清取票位置和入场要求，转告同伴。",
    "phrases": [
      [
        "ticket",
        "票"
      ],
      [
        "gate",
        "入口、闸口"
      ]
    ],
    "example": "Where can I pick up my tickets? — 我在哪里取票？",
    "tip": "at 指定地点，through 表示从某处通过。试着说在二号窗口取票，再从三号门进。",
    "practice": {
      "listen": {
        "source": "Pick up your tickets at window two, then use gate four.",
        "prompt": "几号窗口取票？",
        "options": [
          "四号",
          "一号",
          "二号"
        ],
        "answer": "二号"
      },
      "speak": {
        "prompt": "向工作人员说明要取两张票。",
        "model": "I'd like to pick up two tickets.",
        "criteria": "说清取票和张数。"
      },
      "read": {
        "source": "Online orders: window 5. New sales: window 3. Entrance: gate 1.",
        "prompt": "网上订的票到几号窗口取？",
        "options": [
          "五号",
          "三号",
          "一号"
        ],
        "answer": "五号"
      },
      "write": {
        "prompt": "给朋友发指令，请在三号窗口取票。用 Please、pick up the tickets，数字写英文。",
        "answers": [
          "Please pick up the tickets at window three.",
          "Please, pick up the tickets at window three.",
          "Pick up the tickets at window three, please.",
          "Pick up the tickets at window three please."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Gate one is closed. Please enter through gate five.",
        "prompt": "从几号门进？",
        "options": [
          "一号",
          "五号",
          "三号"
        ],
        "answer": "五号"
      },
      "speak": {
        "prompt": "向朋友说明一号门关闭，改走五号门。",
        "model": "Gate one is closed. Use gate five.",
        "criteria": "原入口关闭，给出新入口。"
      },
      "read": {
        "source": "Blue tickets: gate 2. Red tickets: gate 6. Staff: gate 4.",
        "prompt": "红票走几号门？",
        "options": [
          "二号",
          "四号",
          "六号"
        ],
        "answer": "六号"
      },
      "write": {
        "prompt": "给同伴发指令，请从二号门进入。用 Please、enter through，数字写英文。",
        "answers": [
          "Please enter through gate two.",
          "Please, enter through gate two.",
          "Enter through gate two, please.",
          "Enter through gate two please."
        ]
      }
    }
  },
  {
    "id": "en-22-mail",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "选择寄件方式",
    "goal": "核对费用和送达日，选择合适的服务。",
    "phrases": [
      [
        "standard",
        "普通的"
      ],
      [
        "express",
        "加急的"
      ]
    ],
    "example": "How much is express delivery? — 加急配送多少钱？",
    "tip": "How much 问价钱，How long 问时长。把加急换成普通配送，再分别问价钱和时长。",
    "practice": {
      "listen": {
        "source": "Standard delivery is four dollars. Express is nine.",
        "prompt": "加急多少钱？",
        "options": [
          "九美元",
          "四美元",
          "五美元"
        ],
        "answer": "九美元"
      },
      "speak": {
        "prompt": "询问普通配送需要多久。",
        "model": "How long does standard delivery take?",
        "criteria": "问的是时长，指定普通配送。"
      },
      "read": {
        "source": "Standard: Friday, $5. Express: Wednesday, $8.",
        "prompt": "哪天能收到加急件？",
        "options": [
          "周五",
          "周三",
          "周四"
        ],
        "answer": "周三"
      },
      "write": {
        "prompt": "给邮局客服写消息，用 How much is 询问普通配送的价格。",
        "answers": [
          "How much is standard delivery?",
          "How much is standard delivery, please?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Express takes one day. Standard takes three days.",
        "prompt": "普通配送需几天？",
        "options": [
          "一天",
          "两天",
          "三天"
        ],
        "answer": "三天"
      },
      "speak": {
        "prompt": "说明想用加急并询问能否明天到。",
        "model": "I'd like express delivery. Can it arrive tomorrow?",
        "criteria": "说明加急，确认明天能否到。"
      },
      "read": {
        "source": "Express orders placed before noon arrive tomorrow. Later orders take three days.",
        "prompt": "要明天到，何时前下单？",
        "options": [
          "中午",
          "下午三点",
          "晚上"
        ],
        "answer": "中午"
      },
      "write": {
        "prompt": "给客服写消息，用 How long 和 take 问加急配送需要多久。",
        "answers": [
          "How long does express delivery take?",
          "How long does express delivery take, please?"
        ]
      }
    }
  },
  {
    "id": "en-23-laundry",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "自助洗衣",
    "goal": "分辨洗衣和烘干，提醒室友剩余时间。",
    "phrases": [
      [
        "washer",
        "洗衣机"
      ],
      [
        "dryer",
        "烘干机"
      ]
    ],
    "example": "The dryer is still running. — 烘干机还在运转。",
    "tip": "still running 表示仍在运行，has stopped 表示已经停了。换成洗衣机说两种状态。",
    "practice": {
      "listen": {
        "source": "The washer takes thirty minutes. The dryer takes twenty.",
        "prompt": "烘干需几分钟？",
        "options": [
          "三十",
          "二十",
          "五十"
        ],
        "answer": "二十"
      },
      "speak": {
        "prompt": "告诉室友洗衣机还在运行。",
        "model": "The washer is still running.",
        "criteria": "说对机器和当前状态。"
      },
      "read": {
        "source": "Washer 3: busy. Dryer 4: free. Dryer 5: busy.",
        "prompt": "哪台可以马上用？",
        "options": [
          "四号",
          "三号",
          "五号"
        ],
        "answer": "四号"
      },
      "write": {
        "prompt": "告诉室友二号房的洗衣机还在运行。用 washer 和 still running。",
        "answers": [
          "The washer in room two is still running.",
          "The washer in room 2 is still running."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The dryer has stopped. The washer has ten minutes left.",
        "prompt": "哪台机器已经停了？",
        "options": [
          "烘干机",
          "洗衣机",
          "两台"
        ],
        "answer": "烘干机"
      },
      "speak": {
        "prompt": "提醒室友还有十分钟就洗完。",
        "model": "The washer has ten minutes left.",
        "criteria": "说明洗衣机还剩十分钟。"
      },
      "read": {
        "source": "Drying ends at six. Please collect your clothes by six fifteen.",
        "prompt": "最晚什么时候取衣？",
        "options": [
          "六点",
          "五点半",
          "六点十五"
        ],
        "answer": "六点十五"
      },
      "write": {
        "prompt": "给室友留言，三号烘干机已经停了。用 Dryer 和 has stopped，不缩写。",
        "answers": [
          "Dryer three has stopped.",
          "Dryer 3 has stopped.",
          "Dryer number three has stopped."
        ]
      }
    }
  },
  {
    "id": "en-24-repair",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "报告房间故障",
    "goal": "指出坏掉的设备，确认维修时间。",
    "phrases": [
      [
        "light",
        "灯"
      ],
      [
        "broken",
        "坏了的"
      ]
    ],
    "example": "The kitchen light doesn't work. — 厨房的灯不亮。",
    "tip": "一个灯用 doesn't work，多个灯用 don't work。把厨房换成卧室 bedroom，再从一盏改成多盏。",
    "practice": {
      "listen": {
        "source": "The bedroom light works. It's the kitchen light that needs fixing.",
        "prompt": "哪儿的灯需要修？",
        "options": [
          "浴室",
          "卧室",
          "厨房"
        ],
        "answer": "厨房"
      },
      "speak": {
        "prompt": "向房东说明浴室的灯不亮。",
        "model": "The bathroom light doesn't work.",
        "criteria": "说清浴室和灯的故障。"
      },
      "read": {
        "source": "Repair list: kitchen tap on Monday, bedroom light on Tuesday.",
        "prompt": "周二修什么？",
        "options": [
          "厨房水龙头",
          "卧室灯",
          "浴室灯"
        ],
        "answer": "卧室灯"
      },
      "write": {
        "prompt": "用 The bedroom light 和 work 给房东写卧室灯不亮，用一般现在时否定句。",
        "answers": [
          "The bedroom light doesn't work.",
          "The bedroom light does not work.",
          "The bedroom light doesn’t work."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I can come at two to fix the lights, but not at noon.",
        "prompt": "师傅几点能来？",
        "options": [
          "十二点",
          "两点",
          "三点"
        ],
        "answer": "两点"
      },
      "speak": {
        "prompt": "说明厨房的几盏灯都不亮，问能否今天来。",
        "model": "The kitchen lights don't work. Can you come today?",
        "criteria": "说明多盏灯和今天上门的请求。"
      },
      "read": {
        "source": "Flat A: two broken lights. Flat B: one broken tap. Flat C: no repairs.",
        "prompt": "哪户需要修灯？",
        "options": [
          "A",
          "B",
          "C"
        ],
        "answer": "A"
      },
      "write": {
        "prompt": "给房东写浴室的几盏灯不亮。用 bathroom 和 work 的一般现在时否定句。",
        "answers": [
          "The bathroom lights don't work.",
          "The bathroom lights do not work.",
          "The bathroom lights don’t work."
        ]
      }
    }
  },
  {
    "id": "en-25-invite",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "婉拒与另约",
    "goal": "听懂邀请和备选日期，拒绝后提出新安排。",
    "phrases": [
      [
        "busy",
        "忙的"
      ],
      [
        "instead",
        "改为"
      ]
    ],
    "example": "How about Sunday instead? — 改到周日怎么样？",
    "tip": "How about 后可以接日期或动词的 ing 形式。先提议周六，再提议去游泳。",
    "practice": {
      "listen": {
        "source": "I'm busy on Friday. Can we meet on Saturday instead?",
        "prompt": "提议改到哪天？",
        "options": [
          "周六",
          "周五",
          "周日"
        ],
        "answer": "周六"
      },
      "speak": {
        "prompt": "告诉朋友周六没空，提议改到周日。",
        "model": "I'm busy on Saturday. How about Sunday?",
        "criteria": "先拒绝周六，再提出周日。"
      },
      "read": {
        "source": "Movie night: Friday is full. Seats are available on Sunday only.",
        "prompt": "哪天还能订座？",
        "options": [
          "周五",
          "周六",
          "周日"
        ],
        "answer": "周日"
      },
      "write": {
        "prompt": "给朋友提议改到周一。用 How about 和 instead。",
        "answers": [
          "How about Monday instead?",
          "How about Monday instead, then?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I don't feel like swimming. How about going for a walk?",
        "prompt": "建议做什么？",
        "options": [
          "游泳",
          "看电影",
          "散步"
        ],
        "answer": "散步"
      },
      "speak": {
        "prompt": "邀请朋友周五去看电影。",
        "model": "How about seeing a movie on Friday?",
        "criteria": "电影和周五都明确，语气是邀请。"
      },
      "read": {
        "source": "Lee: Let's go skating. Kim: The rink is closed. Let's swim instead.",
        "prompt": "Kim 提议什么？",
        "options": [
          "滑冰",
          "游泳",
          "散步"
        ],
        "answer": "游泳"
      },
      "write": {
        "prompt": "给朋友提议改成游泳。用 How about 和 instead，活动只用一个词。",
        "answers": [
          "How about swimming instead?",
          "How about swimming instead, then?"
        ]
      }
    }
  },
  {
    "id": "en-26-weather",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "下雨时更改计划",
    "goal": "区分原定计划和最终地点，发出变更通知。",
    "phrases": [
      [
        "rain",
        "下雨"
      ],
      [
        "indoors",
        "在室内"
      ]
    ],
    "example": "Let's meet indoors. — 我们在室内见吧。",
    "tip": "Let's 后跟动词原形，Let's not 后也用原形。把见面换成在外面吃饭，再提出相反建议。",
    "practice": {
      "listen": {
        "source": "It's raining. Let's meet at the library instead of the park.",
        "prompt": "最后在哪儿见？",
        "options": [
          "公园",
          "图书馆",
          "车站"
        ],
        "answer": "图书馆"
      },
      "speak": {
        "prompt": "告诉同伴下雨了，建议在咖啡馆见。",
        "model": "It's raining. Let's meet at the cafe.",
        "criteria": "说明下雨并提出咖啡馆。"
      },
      "read": {
        "source": "Picnic update: Bring your lunch to the hall. The garden is closed.",
        "prompt": "午饭带去哪里？",
        "options": [
          "大厅",
          "花园",
          "教室"
        ],
        "answer": "大厅"
      },
      "write": {
        "prompt": "用 Let's 提议在室内吃饭，地点用一个副词。",
        "answers": [
          "Let's eat indoors.",
          "Let’s eat indoors.",
          "Let us eat indoors."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The rain has stopped, but the field is wet. Let's play in the gym.",
        "prompt": "最终去哪儿活动？",
        "options": [
          "操场",
          "花园",
          "体育馆"
        ],
        "answer": "体育馆"
      },
      "speak": {
        "prompt": "建议不要去公园，改到室内。",
        "model": "Let's not go to the park. Let's stay indoors.",
        "criteria": "否定去公园，提出室内方案。"
      },
      "read": {
        "source": "The outdoor class is canceled. The indoor class starts at three as usual.",
        "prompt": "哪项还照常进行？",
        "options": [
          "户外课",
          "室内课",
          "两项都在"
        ],
        "answer": "室内课"
      },
      "write": {
        "prompt": "用 Let's not 提议别在外面吃饭，地点用 outside。",
        "answers": [
          "Let's not eat outside.",
          "Let’s not eat outside.",
          "Let us not eat outside."
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-30-ielts-1",
    "lang": "en",
    "track": "ielts",
    "level": "备考练习",
    "title": "雅思 Academic · 细节与条件",
    "goal": "用原创材料练听辨、阅读推断和表达。",
    "phrases": [
      [
        "whereas",
        "连接分句表示相比之下"
      ],
      [
        "rose from",
        "从某个数值上升"
      ]
    ],
    "example": "In a trial, library weekend visits rose from 120 to 180 after opening hours were extended. The researchers did not track weekday visits.",
    "tip": "练习短题并做换题复测。写作环节为短填空，口语为自评。本练习采用局部任务，不换算官方分数。",
    "practice": {
      "listen": {
        "source": "The gallery opens at nine, but the school group should use the side entrance at ten fifteen. The main door will be reserved for a delivery.",
        "prompt": "When should the school group arrive?",
        "options": [
          "10:15",
          "9:00",
          "10:50"
        ],
        "answer": "10:15"
      },
      "read": {
        "source": "In a trial, library weekend visits rose from 120 to 180 after opening hours were extended. The researchers did not track weekday visits.",
        "prompt": "Which claim does the text support?",
        "options": [
          "Weekend visits increased.",
          "Weekday visits decreased.",
          "All visits doubled."
        ],
        "answer": "Weekend visits increased."
      },
      "speak": {
        "prompt": "先读材料，再脱稿概括主要变化，并说出材料没有证明什么。 In a trial, library weekend visits rose from 120 to 180 after opening hours were extended. The researchers did not track weekday visits.",
        "model": "In a trial, library weekend visits rose from 120 to 180 after opening hours were extended. The researchers did not track weekday visits.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the trend sentence: Weekend visits rose ___ 120 to 180.",
        "answers": [
          "from"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "You can collect your badge in Room B on Monday. On Tuesday, collection moves downstairs to the reception desk.",
        "prompt": "Where do you collect a badge on Tuesday?",
        "options": [
          "At reception",
          "Room B",
          "The main hall"
        ],
        "answer": "At reception"
      },
      "read": {
        "source": "The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
        "prompt": "What conclusion is justified?",
        "options": [
          "Cycling increased in both districts.",
          "Shelters caused the change.",
          "Cycling declined."
        ],
        "answer": "Cycling increased in both districts."
      },
      "speak": {
        "prompt": "先读材料，再脱稿概括主要变化，并说出材料没有证明什么。 The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
        "model": "The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the comparison: Cycling rose ___ both districts.",
        "answers": [
          "in"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-30-ielts-2",
    "lang": "en",
    "track": "ielts",
    "level": "备考练习",
    "title": "雅思 Academic · 主旨与推断",
    "goal": "用原创材料练听辨、阅读推断和表达。",
    "phrases": [
      [
        "whereas",
        "连接分句表示相比之下"
      ],
      [
        "rose from",
        "从某个数值上升"
      ]
    ],
    "example": "The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
    "tip": "练习短题并做换题复测。写作环节为短填空，口语为自评。本练习采用局部任务，不换算官方分数。",
    "practice": {
      "listen": {
        "source": "You can collect your badge in Room B on Monday. On Tuesday, collection moves downstairs to the reception desk.",
        "prompt": "Where do you collect a badge on Tuesday?",
        "options": [
          "At reception",
          "Room B",
          "The main hall"
        ],
        "answer": "At reception"
      },
      "read": {
        "source": "The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
        "prompt": "What conclusion is justified?",
        "options": [
          "Cycling increased in both districts.",
          "Shelters caused the change.",
          "Cycling declined."
        ],
        "answer": "Cycling increased in both districts."
      },
      "speak": {
        "prompt": "先读材料，再脱稿概括主要变化，并说出材料没有证明什么。 The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
        "model": "The city added sheltered bicycle parking in two districts. Cycling rose in both, but the report does not say whether the increase was caused by the shelters.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the comparison: Cycling rose ___ both districts.",
        "answers": [
          "in"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Please bring the consent form on Friday. You can send your travel receipts any time before Wednesday.",
        "prompt": "When must you bring the consent form?",
        "options": [
          "Friday",
          "Wednesday",
          "Monday"
        ],
        "answer": "Friday"
      },
      "read": {
        "source": "Bus journeys dropped by 5 percent in spring, whereas tram use stayed stable. No winter figures were provided.",
        "prompt": "What stayed unchanged?",
        "options": [
          "Tram use",
          "Bus use",
          "Winter travel"
        ],
        "answer": "Tram use"
      },
      "speak": {
        "prompt": "先读材料，再脱稿概括主要变化，并说出材料没有证明什么。 Bus journeys dropped by 5 percent in spring, whereas tram use stayed stable. No winter figures were provided.",
        "model": "Bus journeys dropped by 5 percent in spring, whereas tram use stayed stable. No winter figures were provided.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the contrast: Bus journeys fell, ___ tram use remained stable.",
        "answers": [
          "whereas"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-30-toefl-1",
    "lang": "en",
    "track": "toefl",
    "level": "备考练习",
    "title": "托福 iBT · 细节与条件",
    "goal": "用原创材料练听辨、阅读推断和表达。",
    "phrases": [
      [
        "waiting list",
        "候补名单"
      ],
      [
        "let me know",
        "告知我"
      ]
    ],
    "example": "The campus workshop is full. Students who register by Thursday will be put on a waiting list and notified if space becomes available.",
    "tip": "练习短题并做换题复测。写作环节为短填空，口语为自评。本练习采用局部任务，不换算官方分数。",
    "practice": {
      "listen": {
        "source": "The lab is closed this morning. Pick up the equipment after two, and return it to the second-floor office before five.",
        "prompt": "Where should the equipment be returned?",
        "options": [
          "The second-floor office",
          "The lab",
          "The front desk"
        ],
        "answer": "The second-floor office"
      },
      "read": {
        "source": "The campus workshop is full. Students who register by Thursday will be put on a waiting list and notified if space becomes available.",
        "prompt": "What happens if you register by Thursday?",
        "options": [
          "You join a waiting list.",
          "Your place is guaranteed.",
          "You skip the workshop."
        ],
        "answer": "You join a waiting list."
      },
      "speak": {
        "prompt": "把自己当作接收通知的学生，读出材料，再脱稿说明下一步怎么做。 The campus workshop is full. Students who register by Thursday will be put on a waiting list and notified if space becomes available.",
        "model": "The campus workshop is full. Students who register by Thursday will be put on a waiting list and notified if space becomes available.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete this email request: Could you ___ me know if a spot opens?",
        "answers": [
          "let"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Before you leave the equipment room, check that the charger is inside the case. A spare charger is available from the librarian.",
        "prompt": "What should you check before leaving?",
        "options": [
          "That the charger is in the case",
          "That the room is locked",
          "That a spare is booked"
        ],
        "answer": "That the charger is in the case"
      },
      "read": {
        "source": "The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
        "prompt": "What changes for a Friday appointment at five?",
        "options": [
          "It moves online.",
          "It is cancelled.",
          "It starts at four."
        ],
        "answer": "It moves online."
      },
      "speak": {
        "prompt": "把自己当作接收通知的学生，读出材料，再脱稿说明下一步怎么做。 The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
        "model": "The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the interview response: I would send an email ___ confirm the change.",
        "answers": [
          "to"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "en-30-toefl-2",
    "lang": "en",
    "track": "toefl",
    "level": "备考练习",
    "title": "托福 iBT · 主旨与推断",
    "goal": "用原创材料练听辨、阅读推断和表达。",
    "phrases": [
      [
        "waiting list",
        "候补名单"
      ],
      [
        "let me know",
        "告知我"
      ]
    ],
    "example": "The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
    "tip": "练习短题并做换题复测。写作环节为短填空，口语为自评。本练习采用局部任务，不换算官方分数。",
    "practice": {
      "listen": {
        "source": "Before you leave the equipment room, check that the charger is inside the case. A spare charger is available from the librarian.",
        "prompt": "What should you check before leaving?",
        "options": [
          "That the charger is in the case",
          "That the room is locked",
          "That a spare is booked"
        ],
        "answer": "That the charger is in the case"
      },
      "read": {
        "source": "The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
        "prompt": "What changes for a Friday appointment at five?",
        "options": [
          "It moves online.",
          "It is cancelled.",
          "It starts at four."
        ],
        "answer": "It moves online."
      },
      "speak": {
        "prompt": "把自己当作接收通知的学生，读出材料，再脱稿说明下一步怎么做。 The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
        "model": "The tutoring center closes at four on Fridays. Appointments booked after four will move online, and students will get a link by email.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the interview response: I would send an email ___ confirm the change.",
        "answers": [
          "to"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Our hiking group will meet at the bus stop. The north trail is closed, so we will take the shorter route along the river.",
        "prompt": "Why is the group changing its route?",
        "options": [
          "The north trail is closed.",
          "The bus is delayed.",
          "The river trail is closed."
        ],
        "answer": "The north trail is closed."
      },
      "read": {
        "source": "Food waste can be reduced when diners choose their portion size. A campus study found that plates chosen by diners had less waste than standard portions.",
        "prompt": "Why were chosen portions discussed?",
        "options": [
          "They were associated with less waste.",
          "They cost more.",
          "They took longer to prepare."
        ],
        "answer": "They were associated with less waste."
      },
      "speak": {
        "prompt": "把自己当作接收通知的学生，读出材料，再脱稿说明下一步怎么做。 Food waste can be reduced when diners choose their portion size. A campus study found that plates chosen by diners had less waste than standard portions.",
        "model": "Food waste can be reduced when diners choose their portion size. A campus study found that plates chosen by diners had less waste than standard portions.",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "Complete the email: Could you tell me ___ the event starts?",
        "answers": [
          "when"
        ]
      }
    }
  },
  {
    "level": "零基础",
    "license": "原创 · MIT",
    "id": "ja-00-first-kana",
    "lang": "ja",
    "title": "日语第一课 · あ・い・う",
    "goal": "听辨、认读和输入三个平假名。",
    "phrases": [
      [
        "あ",
        "a"
      ],
      [
        "い",
        "i"
      ],
      [
        "う",
        "u"
      ]
    ],
    "example": "あい — 两拍，あ、い",
    "exampleAudio": "あい",
    "tip": "启用日语输入法并切到平假名，输入 a / i / u 得到 あ / い / う，确认候选后再检查。う 的嘴唇不要明显前突。",
    "practice": {
      "listen": {
        "source": "あい",
        "prompt": "听到哪一组假名？",
        "options": [
          "あい",
          "いあ",
          "うい"
        ],
        "answer": "あい"
      },
      "read": {
        "source": "い",
        "prompt": "这个假名对应哪个音？",
        "options": [
          "a",
          "i",
          "u"
        ],
        "answer": "i"
      },
      "speak": {
        "prompt": "按 あ、い 的顺序念两拍。",
        "model": "あい",
        "criteria": "对照播放示例，核对发音和顺序。"
      },
      "write": {
        "prompt": "用平假名输入 i。",
        "answers": [
          "い"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "いう",
        "prompt": "听到哪一组假名？",
        "options": [
          "あい",
          "いう",
          "うい"
        ],
        "answer": "いう"
      },
      "read": {
        "source": "う",
        "prompt": "这个假名对应哪个音？",
        "options": [
          "u",
          "a",
          "i"
        ],
        "answer": "u"
      },
      "speak": {
        "prompt": "按 い、う 的顺序念两拍。",
        "model": "いう",
        "criteria": "对照播放示例，核对发音和顺序。"
      },
      "write": {
        "prompt": "用平假名输入 u。",
        "answers": [
          "う"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-01-cafe",
    "title": "在咖啡店点单",
    "goal": "听辨数量，礼貌地说出想点的饮品。",
    "phrases": [
      [
        "コーヒー",
        "咖啡"
      ],
      [
        "お茶",
        "茶"
      ],
      [
        "一つ",
        "一个（ひとつ）"
      ],
      [
        "二つ",
        "两个（ふたつ）"
      ],
      [
        "ください",
        "请给我"
      ]
    ],
    "example": "お茶を二つください。— 请给我两份茶。",
    "tip": "在店里说「饮品＋を＋数量＋ください」。一つ读ひとつ，二つ读ふたつ。「持ち帰り」表示打包。",
    "practice": {
      "listen": {
        "source": "コーヒーを一つ、お茶を二つください。",
        "prompt": "客人要几份咖啡？",
        "options": [
          "一份",
          "两份",
          "三份"
        ],
        "answer": "一份"
      },
      "speak": {
        "prompt": "在柜台点两份咖啡。",
        "model": "コーヒーを二つください。",
        "criteria": "说清咖啡，二つ读作ふたつ，并用ください提出请求。"
      },
      "read": {
        "source": "田中さんはコーヒーです。私はお茶です。",
        "prompt": "谁喝茶？",
        "options": [
          "田中",
          "两个人",
          "我"
        ],
        "answer": "我"
      },
      "write": {
        "prompt": "用「を」和「ください」点一份茶。",
        "answers": [
          "お茶を一つください。",
          "お茶をひとつください。",
          "お茶を1つください。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "お茶を一つ、コーヒーを二つお願いします。",
        "prompt": "哪种饮品要两份？",
        "options": [
          "茶",
          "咖啡",
          "水"
        ],
        "answer": "咖啡"
      },
      "speak": {
        "prompt": "请点一份茶和一份咖啡。",
        "model": "お茶を一つと、コーヒーを一つください。",
        "criteria": "饮品和数量都清楚，用了礼貌表达。"
      },
      "read": {
        "source": "持ち帰り：お茶二つ。店内：コーヒー一つ。",
        "prompt": "哪一份要打包？",
        "options": [
          "两份茶",
          "一份咖啡",
          "一份茶"
        ],
        "answer": "两份茶"
      },
      "write": {
        "prompt": "用「を」和「ください」点两份咖啡。",
        "answers": [
          "コーヒーを二つください。",
          "コーヒーをふたつください。",
          "コーヒーを2つください。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-02-meet",
    "title": "约好见面时间",
    "goal": "读懂改约消息，约朋友在指定地点碰面。",
    "phrases": [
      [
        "駅",
        "车站（えき）"
      ],
      [
        "公園",
        "公园（こうえん）"
      ],
      [
        "三時",
        "三点（さんじ）"
      ],
      [
        "四時",
        "四点（よじ）"
      ],
      [
        "会いましょう",
        "见面吧（あいましょう）"
      ]
    ],
    "example": "三時に駅で会いましょう。— 三点在车站见吧。",
    "tip": "时间后面用「に」，碰面的地点后面用「で」。四時读よじ。看到「ではなく」时，要找后面的新安排。",
    "practice": {
      "listen": {
        "source": "三時に公園で会いましょう。",
        "prompt": "几点见？",
        "options": [
          "两点",
          "四点",
          "三点"
        ],
        "answer": "三点"
      },
      "speak": {
        "prompt": "邀请朋友四点在车站见。",
        "model": "四時に駅で会いましょう。",
        "criteria": "四点读作よじ，说清车站，句尾用了邀请表达。"
      },
      "read": {
        "source": "今日は雨です。公園ではなく、駅で会いましょう。",
        "prompt": "下雨改到哪里见？",
        "options": [
          "公园",
          "车站",
          "家"
        ],
        "answer": "车站"
      },
      "write": {
        "prompt": "用「会いましょう」写一条消息，约三点在公园见。",
        "answers": [
          "三時に公園で会いましょう。",
          "公園で三時に会いましょう。",
          "3時に公園で会いましょう。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "駅ではなく、公園で会いましょう。四時です。",
        "prompt": "最后约在哪里？",
        "options": [
          "公园",
          "车站",
          "咖啡店"
        ],
        "answer": "公园"
      },
      "speak": {
        "prompt": "告诉朋友改为三点在车站碰面。",
        "model": "三時に駅で会いましょう。",
        "criteria": "时间、地点都准确，用に和で连接。"
      },
      "read": {
        "source": "三時は仕事です。四時に公園で会いましょう。",
        "prompt": "对方建议几点见面？",
        "options": [
          "四点",
          "三点",
          "五点"
        ],
        "answer": "四点"
      },
      "write": {
        "prompt": "用「会いましょう」约四点在车站见。",
        "answers": [
          "四時に駅で会いましょう。",
          "駅で四時に会いましょう。",
          "4時に駅で会いましょう。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-03-directions",
    "title": "在车站找出口",
    "goal": "听清车站出口和方向，向站员问路并给同伴指路。",
    "phrases": [
      [
        "東口",
        "东口（ひがしぐち）"
      ],
      [
        "西口",
        "西口（にしぐち）"
      ],
      [
        "右",
        "右边（みぎ）"
      ],
      [
        "左",
        "左边（ひだり）"
      ],
      [
        "曲がってください",
        "请转弯（まがってください）"
      ]
    ],
    "example": "東口を出て、右に曲がってください。— 出东口后请右转。",
    "tip": "「出口を出て」说明先走出哪个出口，「右に」「左に」指出转弯方向。问路时可以说「～はどこですか」。",
    "practice": {
      "listen": {
        "source": "公園へは、西口を出て、左に曲がってください。",
        "prompt": "去公园出了西口后往哪走？",
        "options": [
          "右转",
          "直走",
          "左转"
        ],
        "answer": "左转"
      },
      "speak": {
        "prompt": "向站员礼貌询问东口在哪里。",
        "model": "すみません、東口はどこですか。",
        "criteria": "先引起注意，再说清东口并提问。"
      },
      "read": {
        "source": "東口：バス乗り場　西口：公園　南口：ホテル",
        "prompt": "去公交乘车处走哪个出口？",
        "options": [
          "东口",
          "西口",
          "南口"
        ],
        "answer": "东口"
      },
      "write": {
        "prompt": "给同伴写“请左转”，用「に」和「ください」。",
        "answers": [
          "左に曲がってください。",
          "ひだりにまがってください。",
          "左にまがってください。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "東口は工事中です。バスをご利用の方は、西口へどうぞ。",
        "prompt": "今天坐公交应走哪个出口？",
        "options": [
          "南口",
          "西口",
          "东口"
        ],
        "answer": "西口"
      },
      "speak": {
        "prompt": "告诉朋友出西口后右转。",
        "model": "西口を出て、右に曲がってください。",
        "criteria": "西口读にしぐち，先出站再右转。"
      },
      "read": {
        "source": "図書館へ：南口を出て右へ。二つ目の角を左へ。",
        "prompt": "在第二个路口怎么走？",
        "options": [
          "左转",
          "右转",
          "直走"
        ],
        "answer": "左转"
      },
      "write": {
        "prompt": "发消息问朋友“西口在哪里”，用「はどこですか」。",
        "answers": [
          "西口はどこですか。",
          "にしぐちはどこですか。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-04-shopping",
    "title": "挑尺码和换货",
    "goal": "听清价格和库存，问店员能否换颜色或尺码。",
    "phrases": [
      [
        "青い",
        "蓝色的（あおい）"
      ],
      [
        "白い",
        "白色的（しろい）"
      ],
      [
        "サイズ",
        "尺码"
      ],
      [
        "交換",
        "更换（こうかん）"
      ],
      [
        "レシート",
        "收据"
      ]
    ],
    "example": "白いシャツはありますか。— 有白衬衫吗？",
    "tip": "形容词放在商品名前。用「～に交換できますか」询问能否换成指定款式。",
    "practice": {
      "listen": {
        "source": "青いシャツは千円です。白いシャツは今日は八百円です。",
        "prompt": "白衬衫今天多少钱？",
        "options": [
          "八百日元",
          "一千日元",
          "一千八百日元"
        ],
        "answer": "八百日元"
      },
      "speak": {
        "prompt": "问店员有没有蓝色衬衫。",
        "model": "青いシャツはありますか。",
        "criteria": "说明颜色和商品，并询问是否有货。"
      },
      "read": {
        "source": "青：Ｍのみ　白：Ｍ・Ｌ　黒：売り切れ",
        "prompt": "想买 L 码，可以选哪个颜色？",
        "options": [
          "蓝色",
          "黑色",
          "白色"
        ],
        "answer": "白色"
      },
      "write": {
        "prompt": "发消息问店员有没有白色衬衫，用「はありますか」。",
        "answers": [
          "白いシャツはありますか。",
          "しろいシャツはありますか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "白は売り切れです。青なら、大きいサイズもあります。",
        "prompt": "哪种颜色还有大码？",
        "options": [
          "白色",
          "蓝色",
          "黑色"
        ],
        "answer": "蓝色"
      },
      "speak": {
        "prompt": "询问店员能否换成大一点的尺码。",
        "model": "大きいサイズに交換できますか。",
        "criteria": "说清想要大码，礼貌提出换货。"
      },
      "read": {
        "source": "交換は七日以内です。商品とレシートをお持ちください。",
        "prompt": "换货时除商品外还要带什么？",
        "options": [
          "会员卡",
          "袋子",
          "收据"
        ],
        "answer": "收据"
      },
      "write": {
        "prompt": "用「に交換できますか」问能否换成蓝色衬衫。",
        "answers": [
          "青いシャツに交換できますか。",
          "青いシャツにこうかんできますか。",
          "あおいシャツにこうかんできますか。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-05-booking",
    "title": "预约和改期",
    "goal": "分辨预约空档与原订时间，确认改期后的日期。",
    "phrases": [
      [
        "月曜日",
        "星期一（げつようび）"
      ],
      [
        "金曜日",
        "星期五（きんようび）"
      ],
      [
        "十時",
        "十点（じゅうじ）"
      ],
      [
        "空いていますか",
        "有空吗（あいていますか）"
      ],
      [
        "変更",
        "变更（へんこう）"
      ]
    ],
    "example": "金曜日の十時は空いていますか。— 周五十点有空吗？",
    "tip": "星期与钟点用「の」相连。「～に変更できますか」里「に」指向新的时间。",
    "practice": {
      "listen": {
        "source": "月曜日の十時はいっぱいです。十一時なら空いています。",
        "prompt": "周一还有哪个时段？",
        "options": [
          "十一点",
          "十点",
          "九点"
        ],
        "answer": "十一点"
      },
      "speak": {
        "prompt": "给理发店打电话，问周一十点是否有空。",
        "model": "月曜日の十時は空いていますか。",
        "criteria": "明确星期和钟点，用礼貌问句。"
      },
      "read": {
        "source": "予約：金曜日の十時。受付は九時半からです。",
        "prompt": "预约时间是几点？",
        "options": [
          "九点",
          "九点半",
          "十点"
        ],
        "answer": "十点"
      },
      "write": {
        "prompt": "回复店员“请安排在周五”，用「でお願いします」。",
        "answers": [
          "金曜日でお願いします。",
          "きんようびでお願いします。",
          "金曜日でおねがいします。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ご予約は金曜日から月曜日に変更しました。時間は十時です。",
        "prompt": "变更后是哪天？",
        "options": [
          "周三",
          "周一",
          "周五"
        ],
        "answer": "周一"
      },
      "speak": {
        "prompt": "问前台能否把预约改到周五。",
        "model": "予約を金曜日に変更できますか。",
        "criteria": "明确是预约，说出新的星期并询问。"
      },
      "read": {
        "source": "月曜日：十時は満席。金曜日：十時と十一時に空きあり。",
        "prompt": "想约十点，哪一天有空位？",
        "options": [
          "周五",
          "周一",
          "两天都行"
        ],
        "answer": "周五"
      },
      "write": {
        "prompt": "用「に変更できますか」问能否改到十点。",
        "answers": [
          "十時に変更できますか。",
          "10時に変更できますか。",
          "じゅうじにへんこうできますか。",
          "予約を十時に変更できますか。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-06-handover",
    "title": "交接班和截止时间",
    "goal": "读懂分工变动，给接班同事留言说明任务和期限。",
    "phrases": [
      [
        "早番",
        "早班（はやばん）"
      ],
      [
        "遅番",
        "晚班（おそばん）"
      ],
      [
        "正午",
        "正午（しょうご）"
      ],
      [
        "までに",
        "最迟在……"
      ],
      [
        "報告書",
        "报告（ほうこくしょ）"
      ]
    ],
    "example": "正午までに報告書を送ってください。— 请最迟在中午发出报告。",
    "tip": "「までに」表示完成期限。「十時までに送る」是最迟十点发出，「十時まで働く」是一直工作到十点。",
    "practice": {
      "listen": {
        "source": "リストは確認しました。正午までに報告書を送ってください。",
        "prompt": "接班人还要做什么？",
        "options": [
          "核对清单",
          "调整班次",
          "发送报告"
        ],
        "answer": "发送报告"
      },
      "speak": {
        "prompt": "请接班同事最迟十点核对清单。",
        "model": "十時までにリストを確認してください。",
        "criteria": "说出十点这个期限、清单和核对动作。"
      },
      "read": {
        "source": "早番：リストの確認　遅番：商品の発送　店長：報告書の作成",
        "prompt": "晚班负责什么？",
        "options": [
          "发货",
          "写报告",
          "核对清单"
        ],
        "answer": "发货"
      },
      "write": {
        "prompt": "用「までに」和「送ってください」留言，请同事最迟十点发送报告。",
        "answers": [
          "十時までに報告書を送ってください。",
          "報告書を十時までに送ってください。",
          "10時までに報告書を送ってください。",
          "報告書を10時までに送ってください。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "報告書は十時までに送ってください。リストの確認は正午までで大丈夫です。",
        "prompt": "报告最迟几点发出？",
        "options": [
          "中午十二点",
          "十点",
          "下午两点"
        ],
        "answer": "十点"
      },
      "speak": {
        "prompt": "告诉同事清单已核对，请他发报告。",
        "model": "リストは確認しました。報告書を送ってください。",
        "criteria": "说明已完成的工作和对方要做的事。"
      },
      "read": {
        "source": "交代のお知らせ：今日は田中さんの代わりに山田さんが早番です。遅番は森さんです。",
        "prompt": "今天谁上早班？",
        "options": [
          "田中",
          "森",
          "山田"
        ],
        "answer": "山田"
      },
      "write": {
        "prompt": "用「までに」和「確認します」回复组长，你最迟中午会核对清单。",
        "answers": [
          "正午までにリストを確認します。",
          "リストを正午までに確認します。",
          "昼の十二時までにリストを確認します。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-07-hotel",
    "title": "入住酒店和寄存行李",
    "goal": "听辨入住、退房和取行李的时间，向前台提出请求。",
    "phrases": [
      [
        "チェックイン",
        "办理入住"
      ],
      [
        "チェックアウト",
        "退房"
      ],
      [
        "荷物",
        "行李（にもつ）"
      ],
      [
        "預ける",
        "寄存（あずける）"
      ]
    ],
    "example": "荷物を預けてもいいですか。— 我可以寄存行李吗？",
    "tip": "「預ける」变成「預けて」，接「もいいですか」询问是否允许。「から」表示开始，「まで」表示截止。",
    "practice": {
      "listen": {
        "source": "チェックインは午後三時からです。それまで荷物をお預かりします。",
        "prompt": "下午几点开始办理入住？",
        "options": [
          "两点",
          "三点",
          "四点"
        ],
        "answer": "三点"
      },
      "speak": {
        "prompt": "你提前到了，问前台能否在入住前寄存行李。",
        "model": "チェックインの前に、荷物を預けてもいいですか。",
        "criteria": "说清入住前、行李和寄存请求。"
      },
      "read": {
        "source": "朝食は七時から九時まで。チェックアウトは十時までです。",
        "prompt": "最晚几点退房？",
        "options": [
          "七点",
          "九点",
          "十点"
        ],
        "answer": "十点"
      },
      "write": {
        "prompt": "用「は何時からですか」发消息问酒店几点开始入住。",
        "answers": [
          "チェックインは何時からですか。",
          "チェックインはなんじからですか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "チェックアウトの後も、午後五時まで荷物をお預かりします。",
        "prompt": "退房后行李可以寄存到下午几点？",
        "options": [
          "五点",
          "三点",
          "七点"
        ],
        "answer": "五点"
      },
      "speak": {
        "prompt": "问前台最迟几点退房。",
        "model": "チェックアウトは何時までですか。",
        "criteria": "使用退房一词，问清截止时间。"
      },
      "read": {
        "source": "荷物のお預けは一階のフロントへ。朝食会場は二階、大浴場は三階です。",
        "prompt": "寄存行李要去哪一层？",
        "options": [
          "二楼",
          "一楼",
          "三楼"
        ],
        "answer": "一楼"
      },
      "write": {
        "prompt": "用「てもいいですか」发消息问能否寄存行李。",
        "answers": [
          "荷物を預けてもいいですか。",
          "荷物をあずけてもいいですか。",
          "にもつをあずけてもいいですか。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-08-trains",
    "title": "看站台和换乘",
    "goal": "从广播中听出发车站台，确认换乘车站。",
    "phrases": [
      [
        "空港",
        "机场（くうこう）"
      ],
      [
        "何番線",
        "几号站台（なんばんせん）"
      ],
      [
        "乗り換え",
        "换乘（のりかえ）"
      ],
      [
        "各駅停車",
        "每站都停的列车（かくえきていしゃ）"
      ]
    ],
    "example": "空港行きは何番線ですか。— 去机场的车在几号站台？",
    "tip": "「行き」读ゆき，接在目的地后面。换乘地点用「で」，要换乘的列车用「に」。",
    "practice": {
      "listen": {
        "source": "空港行きの電車は、二番線ではなく、三番線から発車します。",
        "prompt": "去机场的列车改从几号站台发车？",
        "options": [
          "三号",
          "二号",
          "一号"
        ],
        "answer": "三号"
      },
      "speak": {
        "prompt": "向站员询问去机场的列车在几号站台。",
        "model": "すみません、空港行きは何番線ですか。",
        "criteria": "说清机场方向，问站台号。"
      },
      "read": {
        "source": "一番線：快速　　二番線：各駅停車　　三番線：特急",
        "prompt": "每站都停的车在几号站台？",
        "options": [
          "一号",
          "二号",
          "三号"
        ],
        "answer": "二号"
      },
      "write": {
        "prompt": "发消息问朋友在哪里换车，用「どこで」和「乗り換えますか」。",
        "answers": [
          "どこで乗り換えますか。",
          "どこでのりかえますか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "空港へ行く方は、次の駅で各駅停車にお乗り換えください。",
        "prompt": "下一站要换乘哪种列车？",
        "options": [
          "快速",
          "特急",
          "各站停车"
        ],
        "answer": "各站停车"
      },
      "speak": {
        "prompt": "告诉朋友在下一站换车。",
        "model": "次の駅で乗り換えます。",
        "criteria": "说明是下一站，使用表示地点的「で」。"
      },
      "read": {
        "source": "空港まで：快速は乗り換えなし。各駅停車は中央駅で乗り換え。",
        "prompt": "乘各站停车去机场，要在哪里换车？",
        "options": [
          "中央站",
          "机场站",
          "不用换车"
        ],
        "answer": "中央站"
      },
      "write": {
        "prompt": "用「空港行き」和「何番線」问去机场的车在几号站台。",
        "answers": [
          "空港行きは何番線ですか。",
          "空港行きの電車は何番線ですか。",
          "空港行きはなんばんせんですか。"
        ]
      }
    }
  },
  {
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "id": "ja-09-lost",
    "title": "找回遗失物",
    "goal": "向站员描述遗失物，听清领取地点与时间。",
    "phrases": [
      [
        "忘れ物",
        "遗失物（わすれもの）"
      ],
      [
        "財布",
        "钱包（さいふ）"
      ],
      [
        "黒い",
        "黑色的（くろい）"
      ],
      [
        "受け取る",
        "领取（うけとる）"
      ]
    ],
    "example": "電車に黒い財布を忘れました。— 我把黑色钱包落在电车上了。",
    "tip": "「場所に物を忘れました」说明物品落在哪里。问在哪儿领取，用「どこで受け取れますか」。",
    "practice": {
      "listen": {
        "source": "お財布は駅の事務室にあります。改札ではなく、事務室にお越しください。",
        "prompt": "应该去哪里取钱包？",
        "options": [
          "检票口",
          "站台",
          "车站办公室"
        ],
        "answer": "车站办公室"
      },
      "speak": {
        "prompt": "向站员说明你把黑色钱包落在电车上了。",
        "model": "すみません、電車に黒い財布を忘れました。",
        "criteria": "讲清列车、颜色和物品。"
      },
      "read": {
        "source": "忘れ物：バスに白い傘、電車に黒いかばん、駅に黒い傘。",
        "prompt": "黑色雨伞落在哪里？",
        "options": [
          "车站",
          "电车",
          "公交车"
        ],
        "answer": "车站"
      },
      "write": {
        "prompt": "用「どこで」和「受け取れますか」询问在哪里领取。",
        "answers": [
          "どこで受け取れますか。",
          "どこでうけとれますか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "忘れ物の受け取りは、平日は午後六時まで、土曜日は午後四時までです。",
        "prompt": "周六最晚下午几点可以领取？",
        "options": [
          "六点",
          "四点",
          "五点"
        ],
        "answer": "四点"
      },
      "speak": {
        "prompt": "询问工作人员今天能否领取钱包。",
        "model": "今日、財布を受け取れますか。",
        "criteria": "问到今天、钱包和能否领取。"
      },
      "read": {
        "source": "お受け取りには身分証明書が必要です。切符は必要ありません。",
        "prompt": "领取物品需要带什么？",
        "options": [
          "车票",
          "收据",
          "身份证件"
        ],
        "answer": "身份证件"
      },
      "write": {
        "prompt": "用「に」和「忘れました」留言说把钱包落在公交车上了。",
        "answers": [
          "バスに財布を忘れました。",
          "財布をバスに忘れました。",
          "バスにさいふをわすれました。",
          "バスにさいふを忘れました。"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-01",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · あ い う え お",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "あ",
        "平假名 · a"
      ],
      [
        "い",
        "平假名 · i"
      ],
      [
        "う",
        "平假名 · u"
      ],
      [
        "え",
        "平假名 · e"
      ],
      [
        "お",
        "平假名 · o"
      ]
    ],
    "example": "あ a · い i · う u · え e · お o",
    "exampleAudio": "あ、い、う、え、お",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "あ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "あ",
          "い",
          "う",
          "え",
          "お"
        ],
        "answer": "あ"
      },
      "read": {
        "source": "い",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "a",
          "i",
          "u",
          "e",
          "o"
        ],
        "answer": "i"
      },
      "speak": {
        "prompt": "读出 あ、い",
        "model": "あ、い",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 i 配对的平假名。",
        "answers": [
          "い"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "い",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "あ",
          "い",
          "う",
          "え",
          "お"
        ],
        "answer": "い"
      },
      "read": {
        "source": "う",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "a",
          "i",
          "u",
          "e",
          "o"
        ],
        "answer": "u"
      },
      "speak": {
        "prompt": "读出 い、う",
        "model": "い、う",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 u 配对的平假名。",
        "answers": [
          "う"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-02",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · か き く け こ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "か",
        "平假名 · ka"
      ],
      [
        "き",
        "平假名 · ki"
      ],
      [
        "く",
        "平假名 · ku"
      ],
      [
        "け",
        "平假名 · ke"
      ],
      [
        "こ",
        "平假名 · ko"
      ]
    ],
    "example": "か ka · き ki · く ku · け ke · こ ko",
    "exampleAudio": "か、き、く、け、こ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "か",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "か",
          "き",
          "く",
          "け",
          "こ"
        ],
        "answer": "か"
      },
      "read": {
        "source": "き",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ka",
          "ki",
          "ku",
          "ke",
          "ko"
        ],
        "answer": "ki"
      },
      "speak": {
        "prompt": "读出 か、き",
        "model": "か、き",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ki 配对的平假名。",
        "answers": [
          "き"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "き",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "か",
          "き",
          "く",
          "け",
          "こ"
        ],
        "answer": "き"
      },
      "read": {
        "source": "く",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ka",
          "ki",
          "ku",
          "ke",
          "ko"
        ],
        "answer": "ku"
      },
      "speak": {
        "prompt": "读出 き、く",
        "model": "き、く",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ku 配对的平假名。",
        "answers": [
          "く"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-03",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · さ し す せ そ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "さ",
        "平假名 · sa"
      ],
      [
        "し",
        "平假名 · shi"
      ],
      [
        "す",
        "平假名 · su"
      ],
      [
        "せ",
        "平假名 · se"
      ],
      [
        "そ",
        "平假名 · so"
      ]
    ],
    "example": "さ sa · し shi · す su · せ se · そ so",
    "exampleAudio": "さ、し、す、せ、そ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "さ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "さ",
          "し",
          "す",
          "せ",
          "そ"
        ],
        "answer": "さ"
      },
      "read": {
        "source": "し",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "sa",
          "shi",
          "su",
          "se",
          "so"
        ],
        "answer": "shi"
      },
      "speak": {
        "prompt": "读出 さ、し",
        "model": "さ、し",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 shi 配对的平假名。",
        "answers": [
          "し"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "し",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "さ",
          "し",
          "す",
          "せ",
          "そ"
        ],
        "answer": "し"
      },
      "read": {
        "source": "す",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "sa",
          "shi",
          "su",
          "se",
          "so"
        ],
        "answer": "su"
      },
      "speak": {
        "prompt": "读出 し、す",
        "model": "し、す",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 su 配对的平假名。",
        "answers": [
          "す"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-04",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · た ち つ て と",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "た",
        "平假名 · ta"
      ],
      [
        "ち",
        "平假名 · chi"
      ],
      [
        "つ",
        "平假名 · tsu"
      ],
      [
        "て",
        "平假名 · te"
      ],
      [
        "と",
        "平假名 · to"
      ]
    ],
    "example": "た ta · ち chi · つ tsu · て te · と to",
    "exampleAudio": "た、ち、つ、て、と",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "た",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "た",
          "ち",
          "つ",
          "て",
          "と"
        ],
        "answer": "た"
      },
      "read": {
        "source": "ち",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ta",
          "chi",
          "tsu",
          "te",
          "to"
        ],
        "answer": "chi"
      },
      "speak": {
        "prompt": "读出 た、ち",
        "model": "た、ち",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 chi 配对的平假名。",
        "answers": [
          "ち"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ち",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "た",
          "ち",
          "つ",
          "て",
          "と"
        ],
        "answer": "ち"
      },
      "read": {
        "source": "つ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ta",
          "chi",
          "tsu",
          "te",
          "to"
        ],
        "answer": "tsu"
      },
      "speak": {
        "prompt": "读出 ち、つ",
        "model": "ち、つ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 tsu 配对的平假名。",
        "answers": [
          "つ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-05",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · な に ぬ ね の",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "な",
        "平假名 · na"
      ],
      [
        "に",
        "平假名 · ni"
      ],
      [
        "ぬ",
        "平假名 · nu"
      ],
      [
        "ね",
        "平假名 · ne"
      ],
      [
        "の",
        "平假名 · no"
      ]
    ],
    "example": "な na · に ni · ぬ nu · ね ne · の no",
    "exampleAudio": "な、に、ぬ、ね、の",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "な",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "な",
          "に",
          "ぬ",
          "ね",
          "の"
        ],
        "answer": "な"
      },
      "read": {
        "source": "に",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "na",
          "ni",
          "nu",
          "ne",
          "no"
        ],
        "answer": "ni"
      },
      "speak": {
        "prompt": "读出 な、に",
        "model": "な、に",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ni 配对的平假名。",
        "answers": [
          "に"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "に",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "な",
          "に",
          "ぬ",
          "ね",
          "の"
        ],
        "answer": "に"
      },
      "read": {
        "source": "ぬ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "na",
          "ni",
          "nu",
          "ne",
          "no"
        ],
        "answer": "nu"
      },
      "speak": {
        "prompt": "读出 に、ぬ",
        "model": "に、ぬ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 nu 配对的平假名。",
        "answers": [
          "ぬ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-06",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · は ひ ふ へ ほ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "は",
        "平假名 · ha"
      ],
      [
        "ひ",
        "平假名 · hi"
      ],
      [
        "ふ",
        "平假名 · fu"
      ],
      [
        "へ",
        "平假名 · he"
      ],
      [
        "ほ",
        "平假名 · ho"
      ]
    ],
    "example": "は ha · ひ hi · ふ fu · へ he · ほ ho",
    "exampleAudio": "は、ひ、ふ、へ、ほ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "は",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "は",
          "ひ",
          "ふ",
          "へ",
          "ほ"
        ],
        "answer": "は"
      },
      "read": {
        "source": "ひ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ha",
          "hi",
          "fu",
          "he",
          "ho"
        ],
        "answer": "hi"
      },
      "speak": {
        "prompt": "读出 は、ひ",
        "model": "は、ひ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 hi 配对的平假名。",
        "answers": [
          "ひ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ひ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "は",
          "ひ",
          "ふ",
          "へ",
          "ほ"
        ],
        "answer": "ひ"
      },
      "read": {
        "source": "ふ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ha",
          "hi",
          "fu",
          "he",
          "ho"
        ],
        "answer": "fu"
      },
      "speak": {
        "prompt": "读出 ひ、ふ",
        "model": "ひ、ふ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 fu 配对的平假名。",
        "answers": [
          "ふ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-07",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · ま み む め も",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ま",
        "平假名 · ma"
      ],
      [
        "み",
        "平假名 · mi"
      ],
      [
        "む",
        "平假名 · mu"
      ],
      [
        "め",
        "平假名 · me"
      ],
      [
        "も",
        "平假名 · mo"
      ]
    ],
    "example": "ま ma · み mi · む mu · め me · も mo",
    "exampleAudio": "ま、み、む、め、も",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ま",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ま",
          "み",
          "む",
          "め",
          "も"
        ],
        "answer": "ま"
      },
      "read": {
        "source": "み",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ma",
          "mi",
          "mu",
          "me",
          "mo"
        ],
        "answer": "mi"
      },
      "speak": {
        "prompt": "读出 ま、み",
        "model": "ま、み",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 mi 配对的平假名。",
        "answers": [
          "み"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "み",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ま",
          "み",
          "む",
          "め",
          "も"
        ],
        "answer": "み"
      },
      "read": {
        "source": "む",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ma",
          "mi",
          "mu",
          "me",
          "mo"
        ],
        "answer": "mu"
      },
      "speak": {
        "prompt": "读出 み、む",
        "model": "み、む",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 mu 配对的平假名。",
        "answers": [
          "む"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-08",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · や ゆ よ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "や",
        "平假名 · ya"
      ],
      [
        "ゆ",
        "平假名 · yu"
      ],
      [
        "よ",
        "平假名 · yo"
      ]
    ],
    "example": "や ya · ゆ yu · よ yo",
    "exampleAudio": "や、ゆ、よ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "や",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "や",
          "ゆ",
          "よ"
        ],
        "answer": "や"
      },
      "read": {
        "source": "ゆ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ya",
          "yu",
          "yo"
        ],
        "answer": "yu"
      },
      "speak": {
        "prompt": "读出 や、ゆ",
        "model": "や、ゆ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 yu 配对的平假名。",
        "answers": [
          "ゆ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ゆ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "や",
          "ゆ",
          "よ"
        ],
        "answer": "ゆ"
      },
      "read": {
        "source": "よ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ya",
          "yu",
          "yo"
        ],
        "answer": "yo"
      },
      "speak": {
        "prompt": "读出 ゆ、よ",
        "model": "ゆ、よ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 yo 配对的平假名。",
        "answers": [
          "よ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-09",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · ら り る れ ろ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ら",
        "平假名 · ra"
      ],
      [
        "り",
        "平假名 · ri"
      ],
      [
        "る",
        "平假名 · ru"
      ],
      [
        "れ",
        "平假名 · re"
      ],
      [
        "ろ",
        "平假名 · ro"
      ]
    ],
    "example": "ら ra · り ri · る ru · れ re · ろ ro",
    "exampleAudio": "ら、り、る、れ、ろ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ら",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ら",
          "り",
          "る",
          "れ",
          "ろ"
        ],
        "answer": "ら"
      },
      "read": {
        "source": "り",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ra",
          "ri",
          "ru",
          "re",
          "ro"
        ],
        "answer": "ri"
      },
      "speak": {
        "prompt": "读出 ら、り",
        "model": "ら、り",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ri 配对的平假名。",
        "answers": [
          "り"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "り",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ら",
          "り",
          "る",
          "れ",
          "ろ"
        ],
        "answer": "り"
      },
      "read": {
        "source": "る",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ra",
          "ri",
          "ru",
          "re",
          "ro"
        ],
        "answer": "ru"
      },
      "speak": {
        "prompt": "读出 り、る",
        "model": "り、る",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ru 配对的平假名。",
        "answers": [
          "る"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-hiragana-10",
    "lang": "ja",
    "track": "hiragana",
    "level": "零基础",
    "title": "平假名 · わ を ん",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "わ",
        "平假名 · wa"
      ],
      [
        "を",
        "平假名 · wo"
      ],
      [
        "ん",
        "平假名 · n"
      ]
    ],
    "example": "わ wa · を wo · ん n",
    "exampleAudio": "わ、を、ん",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "わ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "わ",
          "を",
          "ん"
        ],
        "answer": "わ"
      },
      "read": {
        "source": "を",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "wa",
          "wo",
          "n"
        ],
        "answer": "wo"
      },
      "speak": {
        "prompt": "读出 わ、を",
        "model": "わ、を",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 wo 配对的平假名。",
        "answers": [
          "を"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "を",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "わ",
          "を",
          "ん"
        ],
        "answer": "を"
      },
      "read": {
        "source": "ん",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "wa",
          "wo",
          "n"
        ],
        "answer": "n"
      },
      "speak": {
        "prompt": "读出 を、ん",
        "model": "を、ん",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 n 配对的平假名。",
        "answers": [
          "ん"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-01",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · ア イ ウ エ オ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ア",
        "片假名 · a"
      ],
      [
        "イ",
        "片假名 · i"
      ],
      [
        "ウ",
        "片假名 · u"
      ],
      [
        "エ",
        "片假名 · e"
      ],
      [
        "オ",
        "片假名 · o"
      ]
    ],
    "example": "ア a · イ i · ウ u · エ e · オ o",
    "exampleAudio": "ア、イ、ウ、エ、オ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ア",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ア",
          "イ",
          "ウ",
          "エ",
          "オ"
        ],
        "answer": "ア"
      },
      "read": {
        "source": "イ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "a",
          "i",
          "u",
          "e",
          "o"
        ],
        "answer": "i"
      },
      "speak": {
        "prompt": "读出 ア、イ",
        "model": "ア、イ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 i 配对的片假名。",
        "answers": [
          "イ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "イ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ア",
          "イ",
          "ウ",
          "エ",
          "オ"
        ],
        "answer": "イ"
      },
      "read": {
        "source": "ウ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "a",
          "i",
          "u",
          "e",
          "o"
        ],
        "answer": "u"
      },
      "speak": {
        "prompt": "读出 イ、ウ",
        "model": "イ、ウ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 u 配对的片假名。",
        "answers": [
          "ウ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-02",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · カ キ ク ケ コ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "カ",
        "片假名 · ka"
      ],
      [
        "キ",
        "片假名 · ki"
      ],
      [
        "ク",
        "片假名 · ku"
      ],
      [
        "ケ",
        "片假名 · ke"
      ],
      [
        "コ",
        "片假名 · ko"
      ]
    ],
    "example": "カ ka · キ ki · ク ku · ケ ke · コ ko",
    "exampleAudio": "カ、キ、ク、ケ、コ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "カ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "カ",
          "キ",
          "ク",
          "ケ",
          "コ"
        ],
        "answer": "カ"
      },
      "read": {
        "source": "キ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ka",
          "ki",
          "ku",
          "ke",
          "ko"
        ],
        "answer": "ki"
      },
      "speak": {
        "prompt": "读出 カ、キ",
        "model": "カ、キ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ki 配对的片假名。",
        "answers": [
          "キ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "キ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "カ",
          "キ",
          "ク",
          "ケ",
          "コ"
        ],
        "answer": "キ"
      },
      "read": {
        "source": "ク",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ka",
          "ki",
          "ku",
          "ke",
          "ko"
        ],
        "answer": "ku"
      },
      "speak": {
        "prompt": "读出 キ、ク",
        "model": "キ、ク",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ku 配对的片假名。",
        "answers": [
          "ク"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-03",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · サ シ ス セ ソ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "サ",
        "片假名 · sa"
      ],
      [
        "シ",
        "片假名 · shi"
      ],
      [
        "ス",
        "片假名 · su"
      ],
      [
        "セ",
        "片假名 · se"
      ],
      [
        "ソ",
        "片假名 · so"
      ]
    ],
    "example": "サ sa · シ shi · ス su · セ se · ソ so",
    "exampleAudio": "サ、シ、ス、セ、ソ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "サ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "サ",
          "シ",
          "ス",
          "セ",
          "ソ"
        ],
        "answer": "サ"
      },
      "read": {
        "source": "シ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "sa",
          "shi",
          "su",
          "se",
          "so"
        ],
        "answer": "shi"
      },
      "speak": {
        "prompt": "读出 サ、シ",
        "model": "サ、シ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 shi 配对的片假名。",
        "answers": [
          "シ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "シ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "サ",
          "シ",
          "ス",
          "セ",
          "ソ"
        ],
        "answer": "シ"
      },
      "read": {
        "source": "ス",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "sa",
          "shi",
          "su",
          "se",
          "so"
        ],
        "answer": "su"
      },
      "speak": {
        "prompt": "读出 シ、ス",
        "model": "シ、ス",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 su 配对的片假名。",
        "answers": [
          "ス"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-04",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · タ チ ツ テ ト",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "タ",
        "片假名 · ta"
      ],
      [
        "チ",
        "片假名 · chi"
      ],
      [
        "ツ",
        "片假名 · tsu"
      ],
      [
        "テ",
        "片假名 · te"
      ],
      [
        "ト",
        "片假名 · to"
      ]
    ],
    "example": "タ ta · チ chi · ツ tsu · テ te · ト to",
    "exampleAudio": "タ、チ、ツ、テ、ト",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "タ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "タ",
          "チ",
          "ツ",
          "テ",
          "ト"
        ],
        "answer": "タ"
      },
      "read": {
        "source": "チ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ta",
          "chi",
          "tsu",
          "te",
          "to"
        ],
        "answer": "chi"
      },
      "speak": {
        "prompt": "读出 タ、チ",
        "model": "タ、チ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 chi 配对的片假名。",
        "answers": [
          "チ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "チ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "タ",
          "チ",
          "ツ",
          "テ",
          "ト"
        ],
        "answer": "チ"
      },
      "read": {
        "source": "ツ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ta",
          "chi",
          "tsu",
          "te",
          "to"
        ],
        "answer": "tsu"
      },
      "speak": {
        "prompt": "读出 チ、ツ",
        "model": "チ、ツ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 tsu 配对的片假名。",
        "answers": [
          "ツ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-05",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · ナ ニ ヌ ネ ノ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ナ",
        "片假名 · na"
      ],
      [
        "ニ",
        "片假名 · ni"
      ],
      [
        "ヌ",
        "片假名 · nu"
      ],
      [
        "ネ",
        "片假名 · ne"
      ],
      [
        "ノ",
        "片假名 · no"
      ]
    ],
    "example": "ナ na · ニ ni · ヌ nu · ネ ne · ノ no",
    "exampleAudio": "ナ、ニ、ヌ、ネ、ノ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ナ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ナ",
          "ニ",
          "ヌ",
          "ネ",
          "ノ"
        ],
        "answer": "ナ"
      },
      "read": {
        "source": "ニ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "na",
          "ni",
          "nu",
          "ne",
          "no"
        ],
        "answer": "ni"
      },
      "speak": {
        "prompt": "读出 ナ、ニ",
        "model": "ナ、ニ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ni 配对的片假名。",
        "answers": [
          "ニ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ニ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ナ",
          "ニ",
          "ヌ",
          "ネ",
          "ノ"
        ],
        "answer": "ニ"
      },
      "read": {
        "source": "ヌ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "na",
          "ni",
          "nu",
          "ne",
          "no"
        ],
        "answer": "nu"
      },
      "speak": {
        "prompt": "读出 ニ、ヌ",
        "model": "ニ、ヌ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 nu 配对的片假名。",
        "answers": [
          "ヌ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-06",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · ハ ヒ フ ヘ ホ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ハ",
        "片假名 · ha"
      ],
      [
        "ヒ",
        "片假名 · hi"
      ],
      [
        "フ",
        "片假名 · fu"
      ],
      [
        "ヘ",
        "片假名 · he"
      ],
      [
        "ホ",
        "片假名 · ho"
      ]
    ],
    "example": "ハ ha · ヒ hi · フ fu · ヘ he · ホ ho",
    "exampleAudio": "ハ、ヒ、フ、ヘ、ホ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ハ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ハ",
          "ヒ",
          "フ",
          "ヘ",
          "ホ"
        ],
        "answer": "ハ"
      },
      "read": {
        "source": "ヒ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ha",
          "hi",
          "fu",
          "he",
          "ho"
        ],
        "answer": "hi"
      },
      "speak": {
        "prompt": "读出 ハ、ヒ",
        "model": "ハ、ヒ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 hi 配对的片假名。",
        "answers": [
          "ヒ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ヒ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ハ",
          "ヒ",
          "フ",
          "ヘ",
          "ホ"
        ],
        "answer": "ヒ"
      },
      "read": {
        "source": "フ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ha",
          "hi",
          "fu",
          "he",
          "ho"
        ],
        "answer": "fu"
      },
      "speak": {
        "prompt": "读出 ヒ、フ",
        "model": "ヒ、フ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 fu 配对的片假名。",
        "answers": [
          "フ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-07",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · マ ミ ム メ モ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "マ",
        "片假名 · ma"
      ],
      [
        "ミ",
        "片假名 · mi"
      ],
      [
        "ム",
        "片假名 · mu"
      ],
      [
        "メ",
        "片假名 · me"
      ],
      [
        "モ",
        "片假名 · mo"
      ]
    ],
    "example": "マ ma · ミ mi · ム mu · メ me · モ mo",
    "exampleAudio": "マ、ミ、ム、メ、モ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "マ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "マ",
          "ミ",
          "ム",
          "メ",
          "モ"
        ],
        "answer": "マ"
      },
      "read": {
        "source": "ミ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ma",
          "mi",
          "mu",
          "me",
          "mo"
        ],
        "answer": "mi"
      },
      "speak": {
        "prompt": "读出 マ、ミ",
        "model": "マ、ミ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 mi 配对的片假名。",
        "answers": [
          "ミ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ミ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "マ",
          "ミ",
          "ム",
          "メ",
          "モ"
        ],
        "answer": "ミ"
      },
      "read": {
        "source": "ム",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ma",
          "mi",
          "mu",
          "me",
          "mo"
        ],
        "answer": "mu"
      },
      "speak": {
        "prompt": "读出 ミ、ム",
        "model": "ミ、ム",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 mu 配对的片假名。",
        "answers": [
          "ム"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-08",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · ヤ ユ ヨ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ヤ",
        "片假名 · ya"
      ],
      [
        "ユ",
        "片假名 · yu"
      ],
      [
        "ヨ",
        "片假名 · yo"
      ]
    ],
    "example": "ヤ ya · ユ yu · ヨ yo",
    "exampleAudio": "ヤ、ユ、ヨ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ヤ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ヤ",
          "ユ",
          "ヨ"
        ],
        "answer": "ヤ"
      },
      "read": {
        "source": "ユ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ya",
          "yu",
          "yo"
        ],
        "answer": "yu"
      },
      "speak": {
        "prompt": "读出 ヤ、ユ",
        "model": "ヤ、ユ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 yu 配对的片假名。",
        "answers": [
          "ユ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ユ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ヤ",
          "ユ",
          "ヨ"
        ],
        "answer": "ユ"
      },
      "read": {
        "source": "ヨ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ya",
          "yu",
          "yo"
        ],
        "answer": "yo"
      },
      "speak": {
        "prompt": "读出 ユ、ヨ",
        "model": "ユ、ヨ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 yo 配对的片假名。",
        "answers": [
          "ヨ"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-09",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · ラ リ ル レ ロ",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ラ",
        "片假名 · ra"
      ],
      [
        "リ",
        "片假名 · ri"
      ],
      [
        "ル",
        "片假名 · ru"
      ],
      [
        "レ",
        "片假名 · re"
      ],
      [
        "ロ",
        "片假名 · ro"
      ]
    ],
    "example": "ラ ra · リ ri · ル ru · レ re · ロ ro",
    "exampleAudio": "ラ、リ、ル、レ、ロ",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ラ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ラ",
          "リ",
          "ル",
          "レ",
          "ロ"
        ],
        "answer": "ラ"
      },
      "read": {
        "source": "リ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ra",
          "ri",
          "ru",
          "re",
          "ro"
        ],
        "answer": "ri"
      },
      "speak": {
        "prompt": "读出 ラ、リ",
        "model": "ラ、リ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ri 配对的片假名。",
        "answers": [
          "リ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "リ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ラ",
          "リ",
          "ル",
          "レ",
          "ロ"
        ],
        "answer": "リ"
      },
      "read": {
        "source": "ル",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "ra",
          "ri",
          "ru",
          "re",
          "ro"
        ],
        "answer": "ru"
      },
      "speak": {
        "prompt": "读出 リ、ル",
        "model": "リ、ル",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 ru 配对的片假名。",
        "answers": [
          "ル"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-10-katakana-10",
    "lang": "ja",
    "track": "katakana",
    "level": "零基础",
    "title": "片假名 · ワ ヲ ン",
    "goal": "听辨、认读与默写本组符号。",
    "phrases": [
      [
        "ワ",
        "片假名 · wa"
      ],
      [
        "ヲ",
        "片假名 · wo"
      ],
      [
        "ン",
        "片假名 · n"
      ]
    ],
    "example": "ワ wa · ヲ wo · ン n",
    "exampleAudio": "ワ、ヲ、ン",
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。",
    "practice": {
      "listen": {
        "source": "ワ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ワ",
          "ヲ",
          "ン"
        ],
        "answer": "ワ"
      },
      "read": {
        "source": "ヲ",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "wa",
          "wo",
          "n"
        ],
        "answer": "wo"
      },
      "speak": {
        "prompt": "读出 ワ、ヲ",
        "model": "ワ、ヲ",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 wo 配对的片假名。",
        "answers": [
          "ヲ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ヲ",
        "prompt": "听示例，选出对应的本组符号。",
        "options": [
          "ワ",
          "ヲ",
          "ン"
        ],
        "answer": "ヲ"
      },
      "read": {
        "source": "ン",
        "prompt": "选出与材料配对的 转写。",
        "options": [
          "wa",
          "wo",
          "n"
        ],
        "answer": "n"
      },
      "speak": {
        "prompt": "读出 ヲ、ン",
        "model": "ヲ、ン",
        "criteria": "对照示例核对目标音。"
      },
      "write": {
        "prompt": "输入与 n 配对的片假名。",
        "answers": [
          "ン"
        ]
      }
    }
  },
  {
    "id": "ja-11-intro",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "はじめまして",
        "初次见面"
      ],
      [
        "出身",
        "籍贯、家乡"
      ],
      [
        "よろしくお願いします",
        "请多关照"
      ]
    ],
    "example": "田中です。大阪出身です。 — 我是田中，来自大阪。",
    "title": "初次见面",
    "goal": "分清家乡与现居地，用日语向小组介绍自己。",
    "tip": "大阪出身です 表示来自大阪，大阪に住んでいます 表示住在大阪。把地名放在出身前。用自己的家乡说一遍，再用朋友的名字加 さんは 写一遍。",
    "practice": {
      "listen": {
        "source": "今は東京に住んでいます。出身は京都です。",
        "prompt": "说话人的家乡在哪里？",
        "options": [
          "大阪",
          "京都",
          "东京"
        ],
        "answer": "京都"
      },
      "speak": {
        "prompt": "你姓林（はやし），初次见面，向同组同学自我介绍并请对方多关照。",
        "model": "はじめまして、林です。よろしくお願いします。",
        "criteria": "先打招呼，报姓，礼貌收尾。"
      },
      "read": {
        "source": "佐藤です。京都出身です。今は大阪に住んでいます。",
        "prompt": "佐藤现在住在哪里？",
        "options": [
          "大阪",
          "京都",
          "东京"
        ],
        "answer": "大阪"
      },
      "write": {
        "prompt": "向小组发消息，用「地名＋出身です」写自己来自东京。",
        "answers": [
          "東京出身です。",
          "私は東京出身です。",
          "東京の出身です。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "山田花子です。花と呼んでください。",
        "prompt": "她希望大家叫她什么？",
        "options": [
          "山田",
          "花子",
          "花"
        ],
        "answer": "花"
      },
      "speak": {
        "prompt": "说自己来自大阪，再礼貌地问对方的家乡。",
        "model": "大阪出身です。ご出身はどちらですか。",
        "criteria": "说出大阪，用问句邀请对方介绍。"
      },
      "read": {
        "source": "私は東京出身です。林さんは京都出身です。",
        "prompt": "林的家乡是哪里？",
        "options": [
          "东京",
          "京都",
          "大阪"
        ],
        "answer": "京都"
      },
      "write": {
        "prompt": "给组员介绍田中来自大阪，用「田中さんは」和「出身です」。",
        "answers": [
          "田中さんは大阪出身です。",
          "田中さんは大阪の出身です。"
        ]
      }
    }
  },
  {
    "id": "ja-12-repeat",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "もう一度",
        "再一次"
      ],
      [
        "ゆっくり",
        "慢慢地"
      ],
      [
        "部屋番号",
        "房间号"
      ]
    ],
    "example": "もう一度お願いします。 — 请再说一次。",
    "title": "没听清时请求重复",
    "goal": "听辨房间号，请求重说或写下信息。",
    "tip": "もう一度お願いします 请对方再来一次，ゆっくりお願いします 请对方慢一点。说清对象时用「名词＋を＋お願いします」。把对象换成姓名，先说再手写。",
    "practice": {
      "listen": {
        "source": "会場は二階の二百三号室です。",
        "prompt": "会场是几号房？",
        "options": [
          "203",
          "230",
          "302"
        ],
        "answer": "203"
      },
      "speak": {
        "prompt": "问前台能否再说一遍房间号。",
        "model": "部屋番号をもう一度お願いします。",
        "criteria": "说出对象和再说一次的请求。"
      },
      "read": {
        "source": "受付は一階です。教室は二階の二百五号室です。",
        "prompt": "教室是几号房？",
        "options": [
          "250",
          "205",
          "105"
        ],
        "answer": "205"
      },
      "write": {
        "prompt": "给前台打字，请再提供一次房间号。用「部屋番号を」和「もう一度お願いします」。",
        "answers": [
          "部屋番号をもう一度お願いします。",
          "もう一度部屋番号をお願いします。",
          "部屋番号をもう一度おねがいします。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "三百一号室から三百五号室に変わりました。",
        "prompt": "改到几号房了？",
        "options": [
          "301",
          "350",
          "305"
        ],
        "answer": "305"
      },
      "speak": {
        "prompt": "电话中请对方说得稍慢一点。",
        "model": "すみません、もう少しゆっくり話してください。",
        "criteria": "明确提出放慢语速，语气礼貌。"
      },
      "read": {
        "source": "名前は分かりました。電話番号をもう一度お願いします。",
        "prompt": "还需要提供什么？",
        "options": [
          "姓名",
          "电话号码",
          "房间号"
        ],
        "answer": "电话号码"
      },
      "write": {
        "prompt": "给同学打字，请再提供一次地址。用「住所を」和「もう一度」。以「お願いします」结尾。",
        "answers": [
          "住所をもう一度お願いします。",
          "もう一度住所をお願いします。",
          "住所をもう一度おねがいします。"
        ]
      }
    }
  },
  {
    "id": "ja-13-late",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "遅れます",
        "会迟到、会晚点"
      ],
      [
        "着きます",
        "到达"
      ],
      [
        "先に",
        "先、提前"
      ]
    ],
    "example": "十分ほど遅れます。 — 我会迟到十分钟左右。",
    "title": "报告迟到",
    "goal": "分清迟到时长和到达时刻，给同伴发消息。",
    "tip": "五分遅れます 表示迟到五分钟，五時に着きます 表示五点到。时长后不用 に，具体钟点后用 に。把五换成七，分别说出两句并手写。",
    "practice": {
      "listen": {
        "source": "電車が遅れています。五時半に着きます。",
        "prompt": "预计什么时候到？",
        "options": [
          "五点",
          "五点半",
          "六点半"
        ],
        "answer": "五点半"
      },
      "speak": {
        "prompt": "向同伴道歉，并说要晚五分钟左右。",
        "model": "すみません、五分ほど遅れます。",
        "criteria": "有歉意，说明大约五分钟。"
      },
      "read": {
        "source": "十分ほど遅れます。駅の北口で待ってください。",
        "prompt": "对方请你在哪里等？",
        "options": [
          "南口",
          "店里",
          "北口"
        ],
        "answer": "北口"
      },
      "write": {
        "prompt": "给同伴打字说会迟到十五分钟左右，用「ほど」和「遅れます」。",
        "answers": [
          "十五分ほど遅れます。",
          "15分ほど遅れます。",
          "十五分ほどおくれます。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "道が混んでいます。先にお店に入ってください。",
        "prompt": "对方希望你先做什么？",
        "options": [
          "进店",
          "点餐",
          "回家"
        ],
        "answer": "进店"
      },
      "speak": {
        "prompt": "告诉朋友你六点到，请他先吃。",
        "model": "六時に着きます。先に食べてください。",
        "criteria": "说清到达时间，并请对方先吃。"
      },
      "read": {
        "source": "七時に駅に着きます。七時半に店に着きます。",
        "prompt": "几点到店？",
        "options": [
          "七点",
          "七点半",
          "八点"
        ],
        "answer": "七点半"
      },
      "write": {
        "prompt": "给同伴打字说八点半到，用「時半に」和「着きます」。",
        "answers": [
          "八時半に着きます。",
          "8時半に着きます。",
          "八時半につきます。"
        ]
      }
    }
  },
  {
    "id": "ja-14-facilities",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "エレベーター",
        "电梯"
      ],
      [
        "階段",
        "楼梯"
      ],
      [
        "隣",
        "旁边"
      ]
    ],
    "example": "エレベーターはありますか。 — 有电梯吗？",
    "title": "找设施和工作人员",
    "goal": "听清设施方位，区分询问物品和询问人员。",
    "tip": "找物用 あります，找人用 います。地点后加 に。把「入口に階段はありますか」中的楼梯换成工作人员（係の人），改好句尾再手写。",
    "practice": {
      "listen": {
        "source": "階段は銀行の隣です。エレベーターは出口の近くです。",
        "prompt": "楼梯紧挨着哪里？",
        "options": [
          "银行",
          "出口",
          "入口"
        ],
        "answer": "银行"
      },
      "speak": {
        "prompt": "问工作人员出口附近有没有电梯。",
        "model": "出口の近くにエレベーターはありますか。",
        "criteria": "说出出口附近，并用询问物品的句尾。"
      },
      "read": {
        "source": "一階の案内図：銀行の隣にトイレがあります。階段は銀行の向かいです。",
        "prompt": "银行对面是什么？",
        "options": [
          "卫生间",
          "楼梯",
          "电梯"
        ],
        "answer": "楼梯"
      },
      "write": {
        "prompt": "给同伴发消息，问入口有没有楼梯。用「入口に」「階段」和「ありますか」。",
        "answers": [
          "入口に階段はありますか。",
          "入口に階段がありますか。",
          "入口に階段ありますか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "案内所には今、誰もいません。係の人は階段の前にいます。",
        "prompt": "工作人员现在在哪里？",
        "options": [
          "问讯处",
          "入口",
          "楼梯前"
        ],
        "answer": "楼梯前"
      },
      "speak": {
        "prompt": "向同伴确认入口有没有工作人员（係の人）。",
        "model": "入口に係の人はいますか。",
        "criteria": "包含入口和工作人员，用询问人的句尾。"
      },
      "read": {
        "source": "係の人は出口にいます。案内所には地図があります。",
        "prompt": "在问讯处能找到什么？",
        "options": [
          "地图",
          "工作人员",
          "钥匙"
        ],
        "answer": "地图"
      },
      "write": {
        "prompt": "给同伴发消息，问出口有没有工作人员。用「出口に」和「係の人」。",
        "answers": [
          "出口に係の人はいますか。",
          "出口に係の人がいますか。",
          "出口に係の人は居ますか。"
        ]
      }
    }
  },
  {
    "id": "ja-15-stock",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "売り切れ",
        "售罄"
      ],
      [
        "牛乳",
        "牛奶"
      ],
      [
        "代わりに",
        "代替、改为"
      ]
    ],
    "example": "牛乳はまだありますか。 — 还有牛奶吗？",
    "title": "确认库存和替代品",
    "goal": "听出哪种商品售罄，改买指定瓶数的饮品。",
    "tip": "まだあります 表示还有，もうありません 表示已经没有。换购用「代わりに＋商品＋を＋数量＋ください」。一瓶、两瓶、三瓶分别读 いっぽん、にほん、さんぼん，换数量再写。",
    "practice": {
      "listen": {
        "source": "パンは売り切れです。牛乳と卵はまだあります。",
        "prompt": "哪种商品已售罄？",
        "options": [
          "鸡蛋",
          "面包",
          "牛奶"
        ],
        "answer": "面包"
      },
      "speak": {
        "prompt": "向店员询问是否还有鸡蛋。",
        "model": "卵はまだありますか。",
        "criteria": "说出鸡蛋并用 まだ 询问。"
      },
      "read": {
        "source": "本日のお知らせ：牛乳は売り切れです。豆乳はまだあります。パンは明日入ります。",
        "prompt": "现在还有什么？",
        "options": [
          "豆浆",
          "牛奶",
          "面包"
        ],
        "answer": "豆浆"
      },
      "write": {
        "prompt": "给店员发消息，问还有没有面包。用「パン」「まだ」和「ありますか」。",
        "answers": [
          "パンはまだありますか。",
          "まだパンはありますか。",
          "パン、まだありますか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "牛乳はもうありません。豆乳なら三本あります。",
        "prompt": "还剩几瓶豆浆？",
        "options": [
          "一瓶",
          "两瓶",
          "三瓶"
        ],
        "answer": "三瓶"
      },
      "speak": {
        "prompt": "牛奶没有了，请改给你两瓶豆浆。",
        "model": "代わりに豆乳を二本ください。",
        "criteria": "说出替代关系、豆浆和两瓶。"
      },
      "read": {
        "source": "注文の変更：お茶を一本から二本に変更。水は三本のまま。",
        "prompt": "改完后要几瓶茶？",
        "options": [
          "一瓶",
          "两瓶",
          "三瓶"
        ],
        "answer": "两瓶"
      },
      "write": {
        "prompt": "给店员留言，改要三瓶水。用「代わりに」「水を」和「ください」。",
        "answers": [
          "代わりに水を三本ください。",
          "代わりに水を3本ください。",
          "代わりに、水を三本ください。",
          "代わりに、水を3本ください。"
        ]
      }
    }
  },
  {
    "id": "ja-16-delivery",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "phrases": [
      [
        "荷物",
        "行李、包裹"
      ],
      [
        "玄関",
        "玄关、门口"
      ],
      [
        "チャイム",
        "门铃"
      ]
    ],
    "example": "荷物は玄関の前に置いてください。 — 请把包裹放在门口。",
    "title": "给快递员留言",
    "goal": "听清包裹放置位置，写下送货请求及禁止事项。",
    "tip": "鳴らしてください 是请按响，鳴らさないでください 是请不要按响。用「チャイムを」开头口头说出两种要求，再手写其中一种让同伴判断。",
    "practice": {
      "listen": {
        "source": "玄関の前ではなく、宅配ボックスに入れてください。",
        "prompt": "包裹应该放在哪里？",
        "options": [
          "快递柜",
          "门口",
          "前台"
        ],
        "answer": "快递柜"
      },
      "speak": {
        "prompt": "请送货员把包裹交给前台保管。",
        "model": "荷物は受付に預けてください。",
        "criteria": "说清包裹、前台和寄放请求。"
      },
      "read": {
        "source": "小さい荷物は宅配ボックスに入れてください。大きい荷物は受付に預けてください。",
        "prompt": "大件交到哪里？",
        "options": [
          "门口",
          "快递柜",
          "前台"
        ],
        "answer": "前台"
      },
      "write": {
        "prompt": "给快递员留言，请按门铃。用「チャイム」和「鳴らしてください」。",
        "answers": [
          "チャイムを鳴らしてください。",
          "チャイムをならしてください。",
          "チャイムは鳴らしてください。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "チャイムは鳴らさないでください。着いたら電話をお願いします。",
        "prompt": "到了该怎样通知？",
        "options": [
          "按门铃",
          "打电话",
          "发消息"
        ],
        "answer": "打电话"
      },
      "speak": {
        "prompt": "请送货员不要打电话，改发消息。",
        "model": "電話はしないでください。メッセージをお願いします。",
        "criteria": "说清不要做的事和替代方式。"
      },
      "read": {
        "source": "赤ちゃんが寝ています。チャイムは鳴らさないでください。ドアを二回ノックしてください。",
        "prompt": "对方希望怎么提醒他？",
        "options": [
          "敲两下门",
          "按两次门铃",
          "打两次电话"
        ],
        "answer": "敲两下门"
      },
      "write": {
        "prompt": "给快递员留言，请不要按门铃。用「チャイム」和「ないでください」。",
        "answers": [
          "チャイムを鳴らさないでください。",
          "チャイムは鳴らさないでください。",
          "チャイムをならさないでください。",
          "チャイムはならさないでください。"
        ]
      }
    }
  },
  {
    "id": "ja-17-hours",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "查询营业时间",
    "goal": "区分营业的起点与终点，确认周末安排。",
    "phrases": [
      [
        "開店",
        "开店（かいてん）"
      ],
      [
        "閉店",
        "关店（へいてん）"
      ]
    ],
    "example": "何時までですか。 — 到几点为止？",
    "tip": "から 表示开始，まで 表示截止。把「九時から五時まで」换成上午十点到下午四点，再分别问两端时间。",
    "practice": {
      "listen": {
        "source": "平日は朝九時から午後六時までです。",
        "prompt": "工作日几点关门？",
        "options": [
          "下午六点",
          "下午五点",
          "上午九点"
        ],
        "answer": "下午六点"
      },
      "speak": {
        "prompt": "向店员询问周日从几点开始营业。",
        "model": "日曜日は何時からですか。",
        "criteria": "说出周日，用 から 问开始时间。"
      },
      "read": {
        "source": "土曜日は午前十時開店、午後四時閉店。日曜日は休みです。",
        "prompt": "周六几点开门？",
        "options": [
          "上午十点",
          "下午四点",
          "全天休息"
        ],
        "answer": "上午十点"
      },
      "write": {
        "prompt": "发消息问今天营业到几点，用「まで」和礼貌问句。",
        "answers": [
          "今日は何時までですか。",
          "今日、何時までですか。",
          "今日何時までですか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "土曜日は十時に開店します。日曜日はお休みです。",
        "prompt": "哪天不营业？",
        "options": [
          "周日",
          "周六",
          "周五"
        ],
        "answer": "周日"
      },
      "speak": {
        "prompt": "问店员明天几点关门，用 閉店。",
        "model": "明日は何時に閉店しますか。",
        "criteria": "说出明天，询问关店时刻。"
      },
      "read": {
        "source": "月曜日は午後一時から、火曜日は午前九時から営業します。",
        "prompt": "周一从几点开始？",
        "options": [
          "中午十二点",
          "下午一点",
          "上午九点"
        ],
        "answer": "下午一点"
      },
      "write": {
        "prompt": "发消息问明天从几点开始营业，用「から」和礼貌问句。",
        "answers": [
          "明日は何時からですか。",
          "明日、何時からですか。",
          "明日何時からですか。"
        ]
      }
    }
  },
  {
    "id": "ja-18-payment",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "结账和收据",
    "goal": "确认支付限制，向收银员说明付款方式。",
    "phrases": [
      [
        "現金",
        "现金（げんきん）"
      ],
      [
        "レシート",
        "收据"
      ]
    ],
    "example": "カードでお願いします。 — 请刷卡。",
    "tip": "「カードで」指选择刷卡，「カードは使えますか」问能否刷卡。换成现金，各说一遍。",
    "practice": {
      "listen": {
        "source": "こちらのレジは現金のみです。カードは隣のレジで使えます。",
        "prompt": "这个收银台只收什么？",
        "options": [
          "电子钱包",
          "银行卡",
          "现金"
        ],
        "answer": "现金"
      },
      "speak": {
        "prompt": "询问能不能刷卡。",
        "model": "カードは使えますか。",
        "criteria": "明确银行卡，询问是否可用。"
      },
      "read": {
        "source": "一番レジは現金のみ。二番レジはカードのみ。三番レジは休止中です。",
        "prompt": "刷卡去几号收银台？",
        "options": [
          "二号",
          "一号",
          "三号"
        ],
        "answer": "二号"
      },
      "write": {
        "prompt": "给店员写现金付款的短请求，用「でお願いします」。",
        "answers": [
          "現金でお願いします。",
          "現金でおねがいします。",
          "現金で、お願いします。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "レシートは袋の中です。おつりはこちらです。",
        "prompt": "收据在哪里？",
        "options": [
          "钱包里",
          "袋子里",
          "柜台上"
        ],
        "answer": "袋子里"
      },
      "speak": {
        "prompt": "说明用现金，并请给收据。",
        "model": "現金でお願いします。レシートもください。",
        "criteria": "选择现金，索要收据。"
      },
      "read": {
        "source": "レシートが必要な方は、会計の前にお知らせください。",
        "prompt": "何时提出收据要求？",
        "options": [
          "付款后",
          "结账前",
          "离店后"
        ],
        "answer": "结账前"
      },
      "write": {
        "prompt": "询问信用卡能否使用，用「使えますか」。",
        "answers": [
          "クレジットカードは使えますか。",
          "クレジットカードが使えますか。",
          "クレジットカード、使えますか。"
        ]
      }
    }
  },
  {
    "id": "ja-19-meal",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "调整餐点配料",
    "goal": "区分去掉、少放与多放，写下点餐备注。",
    "phrases": [
      [
        "玉ねぎ",
        "洋葱（たまねぎ）"
      ],
      [
        "抜き",
        "去掉（ぬき）"
      ]
    ],
    "example": "玉ねぎ抜きでお願いします。 — 请不要放洋葱。",
    "tip": "抜き 完全去掉，少なめ 仍有少量，多め 要多放。把洋葱换成酱汁 ソース，写三种要求。",
    "practice": {
      "listen": {
        "source": "一つは玉ねぎ抜きで、もう一つはチーズ多めでお願いします。",
        "prompt": "第一份要求是什么？",
        "options": [
          "不放洋葱",
          "多放奶酪",
          "少放洋葱"
        ],
        "answer": "不放洋葱"
      },
      "speak": {
        "prompt": "向店员要求少放酱汁。",
        "model": "ソースは少なめでお願いします。",
        "criteria": "说清酱汁，要求少放而非去掉。"
      },
      "read": {
        "source": "一番はチーズ抜き、二番は玉ねぎ少なめ、三番は玉ねぎ抜き。",
        "prompt": "哪份完全不要洋葱？",
        "options": [
          "二号",
          "一号",
          "三号"
        ],
        "answer": "三号"
      },
      "write": {
        "prompt": "请店家不放奶酪，用「抜き」和礼貌请求 お願いします。",
        "answers": [
          "チーズ抜きでお願いします。",
          "チーズは抜きでお願いします。",
          "チーズ抜きでおねがいします。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "玉ねぎはそのままで、ソースだけ少なめにしてください。",
        "prompt": "只减少哪一种？",
        "options": [
          "奶酪",
          "酱汁",
          "洋葱"
        ],
        "answer": "酱汁"
      },
      "speak": {
        "prompt": "告诉店员洋葱多放一点。",
        "model": "玉ねぎは多めでお願いします。",
        "criteria": "指明洋葱，提出加量。"
      },
      "read": {
        "source": "父は野菜多め、母はご飯少なめ。私は普通でお願いします。",
        "prompt": "谁要多放蔬菜？",
        "options": [
          "我",
          "爸爸",
          "妈妈"
        ],
        "answer": "爸爸"
      },
      "write": {
        "prompt": "请店家多放奶酪，用「多め」和礼貌请求 お願いします。",
        "answers": [
          "チーズ多めでお願いします。",
          "チーズは多めでお願いします。",
          "チーズ多めでおねがいします。"
        ]
      }
    }
  },
  {
    "id": "ja-20-borrow",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "借用与归还",
    "goal": "区分借入与借出，约定归还时间。",
    "phrases": [
      [
        "借りる",
        "借入（かりる）"
      ],
      [
        "貸す",
        "借出（かす）"
      ]
    ],
    "example": "ペンを借りてもいいですか。 — 我可以借支笔吗？",
    "tip": "自己借入说 借りてもいいですか，请别人借出说 貸してください。换成伞（傘），分别问一次。",
    "practice": {
      "listen": {
        "source": "傘を貸してください。明日の朝、返します。",
        "prompt": "什么时候还伞？",
        "options": [
          "今天晚上",
          "明天早上",
          "明天下午"
        ],
        "answer": "明天早上"
      },
      "speak": {
        "prompt": "向同学借一本书，约定周一归还。",
        "model": "本を貸してください。月曜日に返します。",
        "criteria": "借书，约定周一还。"
      },
      "read": {
        "source": "田中さんに本を借りました。山田さんにはペンを借りました。",
        "prompt": "书是向谁借的？",
        "options": [
          "山田",
          "田中",
          "林"
        ],
        "answer": "田中"
      },
      "write": {
        "prompt": "用「借りてもいいですか」问同伴能否借伞，物品后加助词。",
        "answers": [
          "傘を借りてもいいですか。",
          "傘を借りても良いですか。",
          "かさを借りてもいいですか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ペンは貸せますが、ノートは今使っています。",
        "prompt": "说话人能借出什么？",
        "options": [
          "笔",
          "伞",
          "笔记本"
        ],
        "answer": "笔"
      },
      "speak": {
        "prompt": "请同学借给你一把伞，用 貸す 的请求形式。",
        "model": "傘を貸してください。",
        "criteria": "对象是伞，请对方借出。"
      },
      "read": {
        "source": "本は金曜日までに、傘は水曜日までに返してください。",
        "prompt": "伞最晚哪天归还？",
        "options": [
          "周五",
          "周日",
          "周三"
        ],
        "answer": "周三"
      },
      "write": {
        "prompt": "用「貸してください」请同学把笔记本借给你，物品后加助词。",
        "answers": [
          "ノートを貸してください。",
          "ノートを貸して下さい。",
          "ノートを貸してくださいね。"
        ]
      }
    }
  },
  {
    "id": "ja-21-tickets",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "取票与入场",
    "goal": "听辨窗口编号和入口，向同伴转达指令。",
    "phrases": [
      [
        "窓口",
        "窗口（まどぐち）"
      ],
      [
        "入場",
        "入场（にゅうじょう）"
      ]
    ],
    "example": "窓口でチケットを受け取ります。 — 在窗口取票。",
    "tip": "动作发生地用 で，通过的入口可以用 から。试着把在窗口取票改成从东门进入。",
    "practice": {
      "listen": {
        "source": "チケットは二番の窓口で受け取ってください。入口は四番です。",
        "prompt": "几号窗口取票？",
        "options": [
          "一号",
          "二号",
          "四号"
        ],
        "answer": "二号"
      },
      "speak": {
        "prompt": "向窗口说明想取两张票。",
        "model": "チケットを二枚受け取りたいです。",
        "criteria": "取票，数量两张。"
      },
      "read": {
        "source": "予約済みの方は五番窓口へ。当日券は三番窓口で販売します。",
        "prompt": "已预约应去几号窗口？",
        "options": [
          "一号",
          "五号",
          "三号"
        ],
        "answer": "五号"
      },
      "write": {
        "prompt": "请同伴在窗口取票，用「受け取ってください」，票用片假名。",
        "answers": [
          "窓口でチケットを受け取ってください。",
          "チケットを窓口で受け取ってください。",
          "窓口でチケットを受け取って下さい。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "西口は閉まっています。東口から入ってください。",
        "prompt": "从哪里进？",
        "options": [
          "西口",
          "东口",
          "南口"
        ],
        "answer": "东口"
      },
      "speak": {
        "prompt": "告诉同伴西口关闭，请从东口进。",
        "model": "西口は使えません。東口から入ってください。",
        "criteria": "指出原入口不可用，给出新入口。"
      },
      "read": {
        "source": "一般のお客様は南口から、スタッフは北口からお入りください。",
        "prompt": "普通观众从哪儿进？",
        "options": [
          "北口",
          "西口",
          "南口"
        ],
        "answer": "南口"
      },
      "write": {
        "prompt": "请同伴从北口进入，使用「から」和礼貌请求句。",
        "answers": [
          "北口から入ってください。",
          "北口から入って下さい。",
          "北口から入ってくださいね。"
        ]
      }
    }
  },
  {
    "id": "ja-22-mail",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "在邮局寄信",
    "goal": "确认邮资和送达日期，选择普通或加急。",
    "phrases": [
      [
        "速達",
        "快递、加急（そくたつ）"
      ],
      [
        "普通郵便",
        "普通邮件（ふつうゆうびん）"
      ]
    ],
    "example": "速達だといくらですか。 — 寄加急的话多少钱？",
    "tip": "いくら 问金额，いつ 问时间。用「普通郵便だと」开头分别提问。",
    "practice": {
      "listen": {
        "source": "この手紙は普通郵便で百十円、速達で四百十円です。",
        "prompt": "这封信寄加急共多少钱？",
        "options": [
          "110日元",
          "300日元",
          "410日元"
        ],
        "answer": "410日元"
      },
      "speak": {
        "prompt": "问柜员普通邮件什么时候到。",
        "model": "普通郵便だといつ届きますか。",
        "criteria": "询问普通邮件的送达时间。"
      },
      "read": {
        "source": "お届け予定：普通郵便は金曜日、速達は水曜日です。",
        "prompt": "加急预计哪天到？",
        "options": [
          "周四",
          "周三",
          "周五"
        ],
        "answer": "周三"
      },
      "write": {
        "prompt": "给客服留言，问寄普通邮件多少钱。用「だと」和礼貌问句。",
        "answers": [
          "普通郵便だといくらですか。",
          "普通郵便だと、いくらですか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "速達なら明日、普通郵便なら月曜日に届きます。",
        "prompt": "普通邮件什么时候到？",
        "options": [
          "周一",
          "今天",
          "明天"
        ],
        "answer": "周一"
      },
      "speak": {
        "prompt": "告诉柜员要寄加急，确认明天能否到。",
        "model": "速達でお願いします。明日届きますか。",
        "criteria": "选择加急，问明天能否送达。"
      },
      "read": {
        "source": "午前中に出すと翌日に届きます。午後に出すと二日後です。",
        "prompt": "要次日到，何时寄出？",
        "options": [
          "上午",
          "下午",
          "晚上"
        ],
        "answer": "上午"
      },
      "write": {
        "prompt": "给客服留言，问加急什么时候到。用「だと」和动词 届く 的礼貌问句。",
        "answers": [
          "速達だといつ届きますか。",
          "速達だと、いつ届きますか。"
        ]
      }
    }
  },
  {
    "id": "ja-23-laundry",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "自助洗衣",
    "goal": "读懂机器状态，告诉室友还要等多久。",
    "phrases": [
      [
        "洗濯機",
        "洗衣机（せんたくき）"
      ],
      [
        "乾燥機",
        "烘干机（かんそうき）"
      ]
    ],
    "example": "乾燥機はまだ動いています。 — 烘干机还在运转。",
    "tip": "まだ動いています 表示仍在运行，もう止まりました 表示已经停了。把烘干机换成洗衣机再说一遍。",
    "practice": {
      "listen": {
        "source": "洗濯は三十分、乾燥は二十分かかります。",
        "prompt": "烘干需要几分钟？",
        "options": [
          "三十",
          "五十",
          "二十"
        ],
        "answer": "二十"
      },
      "speak": {
        "prompt": "说明洗衣机还在运行。",
        "model": "洗濯機はまだ動いています。",
        "criteria": "洗衣机和仍在运行两个信息准确。"
      },
      "read": {
        "source": "三番の洗濯機は使用中。四番の乾燥機は空いています。五番は故障中。",
        "prompt": "哪台能马上用？",
        "options": [
          "五号",
          "四号",
          "三号"
        ],
        "answer": "四号"
      },
      "write": {
        "prompt": "给室友写二楼的洗衣机还在运转。用「まだ」和「動いています」，楼层用汉字。",
        "answers": [
          "二階の洗濯機はまだ動いています。",
          "二階の洗濯機がまだ動いています。",
          "まだ二階の洗濯機が動いています。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "乾燥機は止まりました。洗濯はあと十分です。",
        "prompt": "哪台已经停了？",
        "options": [
          "烘干机",
          "洗衣机",
          "两台"
        ],
        "answer": "烘干机"
      },
      "speak": {
        "prompt": "告诉室友还有十分钟洗完。",
        "model": "洗濯はあと十分で終わります。",
        "criteria": "说清洗衣，还剩十分钟。"
      },
      "read": {
        "source": "乾燥は六時に終わります。六時十五分までに取りに来てください。",
        "prompt": "最晚何时取衣？",
        "options": [
          "六点",
          "五点半",
          "六点十五"
        ],
        "answer": "六点十五"
      },
      "write": {
        "prompt": "给室友写烘干机已经停了。用「もう」和 止まる 的礼貌过去式。",
        "answers": [
          "乾燥機はもう止まりました。",
          "乾燥機がもう止まりました。",
          "もう乾燥機は止まりました。"
        ]
      }
    }
  },
  {
    "id": "ja-24-repair",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "报告房间故障",
    "goal": "向房东说明设备问题，确认上门时间。",
    "phrases": [
      [
        "電気",
        "灯、电（でんき）"
      ],
      [
        "修理",
        "维修（しゅうり）"
      ]
    ],
    "example": "台所の電気がつきません。 — 厨房的灯不亮。",
    "tip": "灯亮用 つきます，不亮用 つきません。修好后用 つきました 报告变化。把台所换成玄関再说。",
    "practice": {
      "listen": {
        "source": "台所の電気はつきますが、玄関の電気がつきません。",
        "prompt": "哪里灯不亮？",
        "options": [
          "卧室",
          "厨房",
          "玄关"
        ],
        "answer": "玄关"
      },
      "speak": {
        "prompt": "向房东说明浴室的灯不亮。",
        "model": "お風呂場の電気がつきません。",
        "criteria": "指出浴室和灯不亮。"
      },
      "read": {
        "source": "月曜日は台所の水道、火曜日は寝室の電気を修理します。",
        "prompt": "周二修什么？",
        "options": [
          "浴室灯",
          "厨房水管",
          "卧室灯"
        ],
        "answer": "卧室灯"
      },
      "write": {
        "prompt": "写给房东，卧室的灯不亮。用「寝室の電気」和「つきません」。",
        "answers": [
          "寝室の電気がつきません。",
          "寝室の電気はつきません。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "お昼は無理ですが、午後二時に修理に伺います。",
        "prompt": "师傅几点来？",
        "options": [
          "下午三点",
          "中午十二点",
          "下午两点"
        ],
        "answer": "下午两点"
      },
      "speak": {
        "prompt": "玄关的灯不亮，问能否今天来修。",
        "model": "玄関の電気がつきません。今日来られますか。",
        "criteria": "故障位置准确，询问今天能否来。"
      },
      "read": {
        "source": "一号室は修理済み。二号室は明日修理します。三号室は見積もり中です。",
        "prompt": "哪间已修好？",
        "options": [
          "一号",
          "三号",
          "二号"
        ],
        "answer": "一号"
      },
      "write": {
        "prompt": "给房东报喜，玄关的灯亮了。用「玄関の電気」和「つきました」。",
        "answers": [
          "玄関の電気がつきました。",
          "玄関の電気はつきました。"
        ]
      }
    }
  },
  {
    "id": "ja-25-invite",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "婉拒与另约",
    "goal": "听出委婉拒绝，向朋友提出替代安排。",
    "phrases": [
      [
        "予定",
        "安排（よてい）"
      ],
      [
        "一緒に",
        "一起（いっしょに）"
      ]
    ],
    "example": "日曜日はどうですか。 — 周日怎么样？",
    "tip": "日期加 はどうですか 提议时间，动词用 ませんか 邀请一起行动。先提议周六，再邀请看电影。",
    "practice": {
      "listen": {
        "source": "金曜日はちょっと難しいです。土曜日はどうですか。",
        "prompt": "改约哪天？",
        "options": [
          "周五",
          "周日",
          "周六"
        ],
        "answer": "周六"
      },
      "speak": {
        "prompt": "说明周六有安排，提议改到周日。",
        "model": "土曜日は予定があります。日曜日はどうですか。",
        "criteria": "婉拒周六，提出周日。"
      },
      "read": {
        "source": "映画の予約状況：金曜日は満席。日曜日のみ空席あり。",
        "prompt": "哪天还有空位？",
        "options": [
          "周日",
          "周五",
          "周六"
        ],
        "answer": "周日"
      },
      "write": {
        "prompt": "给朋友提议周一怎么样，用「どうですか」。",
        "answers": [
          "月曜日はどうですか。",
          "月曜日、どうですか。",
          "月曜日は、どうですか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "泳ぐのはちょっと。散歩しませんか。",
        "prompt": "建议做什么？",
        "options": [
          "游泳",
          "散步",
          "看电影"
        ],
        "answer": "散步"
      },
      "speak": {
        "prompt": "邀请朋友周五一起看电影。",
        "model": "金曜日に一緒に映画を見ませんか。",
        "criteria": "周五、电影和邀请语气都明确。"
      },
      "read": {
        "source": "林：スケートに行きませんか。森：今日は休みですよ。泳ぎに行きませんか。",
        "prompt": "森建议做什么？",
        "options": [
          "散步",
          "滑冰",
          "游泳"
        ],
        "answer": "游泳"
      },
      "write": {
        "prompt": "邀请朋友一起散步，写出“一起”，用「しませんか」结尾。",
        "answers": [
          "一緒に散歩しませんか。",
          "いっしょに散歩しませんか。",
          "一緒に、散歩しませんか。"
        ]
      }
    }
  },
  {
    "id": "ja-26-weather",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "下雨时更改计划",
    "goal": "分清原计划和新地点，提议室内活动。",
    "phrases": [
      [
        "雨",
        "雨（あめ）"
      ],
      [
        "室内",
        "室内（しつない）"
      ]
    ],
    "example": "室内で食べましょう。 — 在室内吃吧。",
    "tip": "活动地点用 で，移动目的地用 に。先说在教室吃，再说去教室，比较助词。",
    "practice": {
      "listen": {
        "source": "雨なので、公園ではなく図書館で会いましょう。",
        "prompt": "改到哪里见面？",
        "options": [
          "图书馆",
          "公园",
          "车站"
        ],
        "answer": "图书馆"
      },
      "speak": {
        "prompt": "告诉朋友因为下雨，改在咖啡馆见。",
        "model": "雨なので、カフェで会いましょう。",
        "criteria": "说出下雨和新的见面地点。"
      },
      "read": {
        "source": "庭は使えません。お弁当はホールで食べてください。",
        "prompt": "在哪里吃便当？",
        "options": [
          "花园",
          "大厅",
          "教室"
        ],
        "answer": "大厅"
      },
      "write": {
        "prompt": "给朋友写在教室吃吧。用「教室」和「食べましょう」，注意地点助词。",
        "answers": [
          "教室で食べましょう。",
          "教室で、食べましょう。",
          "教室でお昼を食べましょう。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "雨はやみましたが、運動場はぬれています。体育館に行きましょう。",
        "prompt": "最后建议去哪里？",
        "options": [
          "花园",
          "体育馆",
          "操场"
        ],
        "answer": "体育馆"
      },
      "speak": {
        "prompt": "提议不去公园，改去体育馆。",
        "model": "公園ではなく、体育館に行きましょう。",
        "criteria": "排除公园，改去体育馆。"
      },
      "read": {
        "source": "屋外のレッスンは中止です。室内のレッスンは予定通り三時に始まります。",
        "prompt": "哪项照常进行？",
        "options": [
          "两项都在",
          "户外课",
          "室内课"
        ],
        "answer": "室内课"
      },
      "write": {
        "prompt": "给朋友发消息，提议去教室。用「教室」和「行きましょう」，用 に 或 へ。",
        "answers": [
          "教室に行きましょう。",
          "教室へ行きましょう。"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-30-n1-1",
    "lang": "ja",
    "track": "n1",
    "level": "备考练习",
    "title": "JLPT N1 · 细节与条件",
    "goal": "用原创材料练听辨、阅读推断和表达。",
    "phrases": [
      [
        "見送る",
        "暂缓实施"
      ],
      [
        "経過措置",
        "过渡措施"
      ]
    ],
    "example": "制度の改定に際し、従来の利用者が不利益を被らないよう、半年の経過措置を設ける。",
    "tip": "练习短题并做换题复测。写作环节为短填空，口语为自评。口语和写作是课外表达训练，不计入 JLPT。",
    "practice": {
      "listen": {
        "source": "町では利用者が少ないため図書館の開館時間を短縮する案が出た。ただ、夕方しか来られない人もいる。議会は結論を出さず、まず一か月だけ時間を変えて影響を確かめることにした。",
        "prompt": "議会はまず何をするか。",
        "options": [
          "試行して影響を調べる",
          "図書館を閉鎖する",
          "案を撤回する"
        ],
        "answer": "試行して影響を調べる"
      },
      "read": {
        "source": "制度の改定に際し、従来の利用者が不利益を被らないよう、半年の経過措置を設ける。",
        "prompt": "経過措置を設ける目的は何か。",
        "options": [
          "既存利用者を守る",
          "改定を断念する",
          "新規利用を禁じる"
        ],
        "answer": "既存利用者を守る"
      },
      "speak": {
        "prompt": "用日语概括下列材料，并解释限制条件。 制度の改定に際し、従来の利用者が不利益を被らないよう、半年の経過措置を設ける。",
        "model": "制度の改定に際し、従来の利用者が不利益を被らないよう、半年の経過措置を設ける。",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "改定の時を表す二字の漢字を使い「改定___し」を完成させる。",
        "answers": [
          "に際"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "受講者から費用が高いとの声があった。値下げは見送るものの、来月から教材を追加料金なしで貸し出す。",
        "prompt": "来月、何が変わるか。",
        "options": [
          "教材を無料で借りられる",
          "受講料が下がる",
          "教材の貸し出しが終了する"
        ],
        "answer": "教材を無料で借りられる"
      },
      "read": {
        "source": "事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
        "prompt": "何を主な判断材料としているか。",
        "options": [
          "住民への効果",
          "費用の大きさ",
          "応募者の人数"
        ],
        "answer": "住民への効果"
      },
      "speak": {
        "prompt": "用日语概括下列材料，并解释限制条件。 事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
        "model": "事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "「金額の大小」を本文と同じ二字の熟語で書く。",
        "answers": [
          "多寡"
        ]
      }
    }
  },
  {
    "license": "原创 · MIT",
    "id": "ja-30-n1-2",
    "lang": "ja",
    "track": "n1",
    "level": "备考练习",
    "title": "JLPT N1 · 主旨与推断",
    "goal": "用原创材料练听辨、阅读推断和表达。",
    "phrases": [
      [
        "見送る",
        "暂缓实施"
      ],
      [
        "経過措置",
        "过渡措施"
      ]
    ],
    "example": "事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
    "tip": "练习短题并做换题复测。写作环节为短填空，口语为自评。口语和写作是课外表达训练，不计入 JLPT。",
    "practice": {
      "listen": {
        "source": "受講者から費用が高いとの声があった。値下げは見送るものの、来月から教材を追加料金なしで貸し出す。",
        "prompt": "来月、何が変わるか。",
        "options": [
          "教材を無料で借りられる",
          "受講料が下がる",
          "教材の貸し出しが終了する"
        ],
        "answer": "教材を無料で借りられる"
      },
      "read": {
        "source": "事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
        "prompt": "何を主な判断材料としているか。",
        "options": [
          "住民への効果",
          "費用の大きさ",
          "応募者の人数"
        ],
        "answer": "住民への効果"
      },
      "speak": {
        "prompt": "用日语概括下列材料，并解释限制条件。 事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
        "model": "事業の採否は費用の多寡ではなく、地域住民にどれほど恩恵が及ぶかで判断する。",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "「金額の大小」を本文と同じ二字の熟語で書く。",
        "answers": [
          "多寡"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "当初は市内全域で実施する予定だったが、準備が間に合わないため、来月は北地区に限って始める。",
        "prompt": "来月の対象は。",
        "options": [
          "北地区",
          "市内全域",
          "南地区"
        ],
        "answer": "北地区"
      },
      "read": {
        "source": "利用券は紛失しても原則再発行しない。ただし、盗難届を提出した場合はこの限りではない。",
        "prompt": "再発行が認められ得る条件は。",
        "options": [
          "盗難届の提出",
          "単なる紛失",
          "有効期限切れ"
        ],
        "answer": "盗難届の提出"
      },
      "speak": {
        "prompt": "用日语概括下列材料，并解释限制条件。 利用券は紛失しても原則再発行しない。ただし、盗難届を提出した場合はこの限りではない。",
        "model": "利用券は紛失しても原則再発行しない。ただし、盗難届を提出した場合はこの限りではない。",
        "criteria": "核对关键信息与限制条件，自己判断是否说清楚。"
      },
      "write": {
        "prompt": "「例外である」を示す本文の文末表現を書く。",
        "answers": [
          "この限りではない"
        ]
      }
    }
  }
];
if (typeof module !== "undefined") module.exports = LESSONS;
