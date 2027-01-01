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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "iː": {
        "word": "sheep",
        "gloss": "绵羊",
        "compare": "/ɪ/",
        "tip": "嘴角微展，舌前部抬高，保持平稳发声。"
      },
      "ɪ": {
        "word": "ship",
        "gloss": "船",
        "compare": "/iː/",
        "tip": "嘴角放松，舌位比 /iː/ 略低，短促收音。"
      },
      "e": {
        "word": "bed",
        "gloss": "床",
        "compare": "/æ/",
        "tip": "下巴略放低，舌前部抬起，唇形自然。"
      },
      "æ": {
        "word": "cat",
        "gloss": "猫",
        "compare": "/e/",
        "tip": "舌头靠前，嘴比 /e/ 张得更大，听 cat 中间的音。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "ɑː": {
        "word": "father",
        "gloss": "父亲",
        "compare": "/ʌ/",
        "tip": "下巴放低，舌头往后放，嘴唇不收圆。"
      },
      "ɒ": {
        "word": "hot",
        "gloss": "热的",
        "compare": "/ɔː/",
        "tip": "下巴放低，嘴唇稍圆，听 hot 中间的短音。"
      },
      "ɔː": {
        "word": "law",
        "gloss": "法律",
        "compare": "/ɒ/",
        "tip": "双唇收圆，舌后部比 /ɒ/ 稍高，保持发声。"
      },
      "ʊ": {
        "word": "foot",
        "gloss": "脚",
        "compare": "/uː/",
        "tip": "嘴唇稍圆但放松，舌位比 /uː/ 略低。"
      },
      "uː": {
        "word": "food",
        "gloss": "食物",
        "compare": "/ʊ/",
        "tip": "双唇收圆，舌面抬高，平稳延长。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "ʌ": {
        "word": "cup",
        "gloss": "杯子",
        "compare": "/ɑː/",
        "tip": "嘴唇放松，下巴稍放低，听 cup 中间的音。"
      },
      "ɜː": {
        "word": "bird",
        "gloss": "鸟",
        "compare": "/ə/",
        "tip": "舌头放在口腔中央，嘴唇放松，保持发声。"
      },
      "ə": {
        "word": "about",
        "gloss": "关于",
        "compare": "/ɜː/",
        "tip": "舌头和嘴唇都放松，轻轻带过，听 about 开头的弱音。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "eɪ": {
        "word": "day",
        "gloss": "白天",
        "compare": "/aɪ/",
        "tip": "从 /e/ 滑向 /ɪ/，下巴稍抬起，一口气读完。"
      },
      "aɪ": {
        "word": "time",
        "gloss": "时间",
        "compare": "/eɪ/",
        "tip": "先张大嘴，再滑向 /ɪ/，嘴角微展。"
      },
      "ɔɪ": {
        "word": "boy",
        "gloss": "男孩",
        "compare": "/ɔː/",
        "tip": "先收圆嘴唇，再滑向 /ɪ/，嘴角逐渐展开。"
      },
      "əʊ": {
        "word": "go",
        "gloss": "去",
        "compare": "/aʊ/",
        "tip": "嘴唇从放松到收圆，连贯滑向 /ʊ/。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "aʊ": {
        "word": "now",
        "gloss": "现在",
        "compare": "/əʊ/",
        "tip": "先张大嘴，再逐渐收圆双唇，滑向 /ʊ/。"
      },
      "ɪə": {
        "word": "near",
        "gloss": "近的",
        "compare": "/eə/",
        "tip": "从 /ɪ/ 起音，舌头放松滑向口腔中央。"
      },
      "eə": {
        "word": "hair",
        "gloss": "头发",
        "compare": "/ɪə/",
        "tip": "从 /e/ 起音，舌头向中间放松，连成一拍。"
      },
      "ʊə": {
        "word": "tour",
        "gloss": "旅行",
        "compare": "/ʊ/",
        "tip": "先轻轻收圆嘴唇，再放松滑向 /ə/。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "p": {
        "word": "pen",
        "gloss": "笔",
        "compare": "/b/",
        "tip": "双唇闭紧再突然放开，感受 pen 开头的气流，别加元音。"
      },
      "b": {
        "word": "bag",
        "gloss": "包",
        "compare": "/p/",
        "tip": "双唇合拢再放开，听 bag 开头，送气比 /p/ 弱。"
      },
      "t": {
        "word": "tea",
        "gloss": "茶",
        "compare": "/d/",
        "tip": "舌尖抵住上齿背后的凸起再弹开，感受 tea 开头的气流。"
      },
      "d": {
        "word": "dog",
        "gloss": "狗",
        "compare": "/t/",
        "tip": "舌尖轻抵上齿背后的凸起再放开，送气比 /t/ 弱。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "k": {
        "word": "key",
        "gloss": "钥匙",
        "compare": "/ɡ/",
        "tip": "舌后部顶住软腭再放开，听 key 开头的气流。"
      },
      "ɡ": {
        "word": "go",
        "gloss": "去",
        "compare": "/k/",
        "tip": "舌后部顶住软腭再放开，送气比 /k/ 弱。"
      },
      "f": {
        "word": "fan",
        "gloss": "风扇",
        "compare": "/v/",
        "tip": "上齿轻碰下唇，让气流从缝隙吹出，喉咙不振动。"
      },
      "v": {
        "word": "van",
        "gloss": "厢式车",
        "compare": "/f/",
        "tip": "上齿轻碰下唇，保持气流，轻摸喉咙感受振动。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "θ": {
        "word": "thin",
        "gloss": "瘦的",
        "compare": "/ð/",
        "tip": "舌尖轻放在上下齿之间，缓缓送气，喉咙不振动。"
      },
      "ð": {
        "word": "this",
        "gloss": "这个",
        "compare": "/θ/",
        "tip": "舌尖轻放在上下齿之间，送气时让喉咙振动。"
      },
      "s": {
        "word": "see",
        "gloss": "看见",
        "compare": "/z/",
        "tip": "舌尖靠近上齿背后的凸起，气流从中间窄缝吹出。"
      },
      "z": {
        "word": "zoo",
        "gloss": "动物园",
        "compare": "/s/",
        "tip": "保持 /s/ 的舌位，同时让喉咙振动。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "ʃ": {
        "word": "shoe",
        "gloss": "鞋",
        "compare": "/ʒ/",
        "tip": "双唇略向前，舌头比 /s/ 稍靠后，持续送气。"
      },
      "ʒ": {
        "word": "vision",
        "gloss": "视力",
        "compare": "/ʃ/",
        "tip": "保持 /ʃ/ 的口型，让喉咙振动，听 vision 中间的音。"
      },
      "h": {
        "word": "hat",
        "gloss": "帽子",
        "compare": "/f/",
        "tip": "嘴巴放松，像呵气一样轻轻呼气，接上 hat 的元音。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "tʃ": {
        "word": "chair",
        "gloss": "椅子",
        "compare": "/dʒ/",
        "tip": "舌头先抵住上齿后方，再放开送出 /ʃ/，连成一个音。"
      },
      "dʒ": {
        "word": "jam",
        "gloss": "果酱",
        "compare": "/tʃ/",
        "tip": "保持 /tʃ/ 的动作，减弱送气，听 jam 开头的浊音。"
      },
      "m": {
        "word": "man",
        "gloss": "男人",
        "compare": "/n/",
        "tip": "双唇闭合，气流从鼻腔出来，感受鼻子的振动。"
      },
      "n": {
        "word": "net",
        "gloss": "网",
        "compare": "/ŋ/",
        "tip": "舌尖抵住上齿背后的凸起，双唇分开，用鼻腔发声。"
      },
      "ŋ": {
        "word": "sing",
        "gloss": "唱歌",
        "compare": "/n/",
        "tip": "舌尖放松，舌后部抬起堵住口腔，听 sing 末尾，别再加 /ɡ/。"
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
    "tip": "例词与本组目标音一一配对。使用音标键输入。采用传统英式转写，个别词的读音因口音而异。 先听单音，再听例词。短促辅音结合例词辨认。",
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
    },
    "sounds": {
      "l": {
        "word": "leaf",
        "gloss": "叶子",
        "compare": "/r/",
        "tip": "舌尖抵住上齿背后的凸起，让气流从舌头两侧通过。"
      },
      "r": {
        "word": "red",
        "gloss": "红色",
        "compare": "/l/",
        "tip": "舌尖抬起但不碰上腭，嘴唇略向前，听 red 开头。"
      },
      "j": {
        "word": "yes",
        "gloss": "是",
        "compare": "/w/",
        "tip": "舌前部靠近硬腭，迅速滑向后面的元音，听 yes 开头。"
      },
      "w": {
        "word": "wet",
        "gloss": "湿的",
        "compare": "/j/",
        "tip": "先收圆嘴唇，再迅速打开接后面的元音，听 wet 开头。"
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
    "id": "en-31-weekend",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "聊周末去向",
    "goal": "说清哪天去了哪里，追问朋友的经历。",
    "phrases": [
      [
        "yesterday",
        "昨天"
      ],
      [
        "park",
        "公园"
      ]
    ],
    "example": "I went to the park yesterday. — 昨天我去了公园。",
    "tip": "go 的过去式是 went。问过去的事用 Did 加动词原形，试问对方有没有去公园。",
    "practice": {
      "listen": {
        "source": "I went to the beach on Saturday and the park on Sunday.",
        "prompt": "周六去了哪儿？",
        "options": [
          "海边",
          "公园",
          "书店"
        ],
        "answer": "海边"
      },
      "speak": {
        "prompt": "向同学说你周日去了海边。",
        "model": "I went to the beach on Sunday.",
        "criteria": "说出周日、海边和过去的动作。"
      },
      "read": {
        "source": "Saturday: I stayed home. Sunday: I visited the zoo.",
        "prompt": "哪天去了动物园？",
        "options": [
          "周日",
          "两天都去",
          "周六"
        ],
        "answer": "周日"
      },
      "write": {
        "prompt": "告诉朋友昨天去了图书馆。用 went 和 library。",
        "answers": [
          "I went to the library yesterday.",
          "Yesterday I went to the library.",
          "Yesterday, I went to the library."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I planned to go to the zoo, but I stayed home.",
        "prompt": "最后在哪里？",
        "options": [
          "学校",
          "动物园",
          "家里"
        ],
        "answer": "家里"
      },
      "speak": {
        "prompt": "问同伴昨天去没去动物园。",
        "model": "Did you go to the zoo yesterday?",
        "criteria": "问的是昨天是否去过，地点是动物园。"
      },
      "read": {
        "source": "I went to the market with my sister. Dad stayed home.",
        "prompt": "谁一起去了市场？",
        "options": [
          "爸爸",
          "朋友",
          "姐姐或妹妹"
        ],
        "answer": "姐姐或妹妹"
      },
      "write": {
        "prompt": "问朋友周六去了公园吗。用 Did 开头。",
        "answers": [
          "Did you go to the park on Saturday?",
          "Did you go to the park Saturday?"
        ]
      }
    }
  },
  {
    "id": "en-32-breakfast",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "聊早餐和习惯",
    "goal": "分清平时吃什么和今天实际吃了什么。",
    "phrases": [
      [
        "usually",
        "平时"
      ],
      [
        "bread",
        "面包"
      ]
    ],
    "example": "I usually eat bread. — 我平时吃面包。",
    "tip": "平时用 eat，过去用 ate，过去没吃用 didn't eat。试把面包换成鸡蛋。",
    "practice": {
      "listen": {
        "source": "I usually eat eggs, but this morning I had rice.",
        "prompt": "今天早上吃了什么？",
        "options": [
          "鸡蛋",
          "米饭",
          "面包"
        ],
        "answer": "米饭"
      },
      "speak": {
        "prompt": "告诉室友今早吃了面包。",
        "model": "I ate bread this morning.",
        "criteria": "有今早、面包和已完成的动作。"
      },
      "read": {
        "source": "Breakfast log: Monday, rice. Tuesday, eggs. Wednesday, bread.",
        "prompt": "周二早餐吃什么？",
        "options": [
          "米饭",
          "鸡蛋",
          "面包"
        ],
        "answer": "鸡蛋"
      },
      "write": {
        "prompt": "给朋友写今早吃了鸡蛋。用 ate，鸡蛋用复数。",
        "answers": [
          "I ate eggs this morning.",
          "This morning I ate eggs.",
          "This morning, I ate eggs."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "We had tea and fruit. We didn't have any bread.",
        "prompt": "没吃什么？",
        "options": [
          "水果",
          "两样都没吃",
          "面包"
        ],
        "answer": "面包"
      },
      "speak": {
        "prompt": "告诉朋友早上没吃鸡蛋。",
        "model": "I didn't eat eggs this morning.",
        "criteria": "否定过去，说明食物和时间。"
      },
      "read": {
        "source": "Yesterday I skipped breakfast. Today I had soup at eight.",
        "prompt": "哪天没吃早餐？",
        "options": [
          "今天",
          "两天",
          "昨天"
        ],
        "answer": "昨天"
      },
      "write": {
        "prompt": "给朋友写昨天没吃面包。用 eat 的过去否定式。",
        "answers": [
          "I didn't eat bread yesterday.",
          "I did not eat bread yesterday.",
          "I didn't eat any bread yesterday.",
          "I didn’t eat bread yesterday.",
          "I didn’t eat any bread yesterday."
        ]
      }
    }
  },
  {
    "id": "en-33-photos",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "分享旅行照片",
    "goal": "说出照片由谁拍、在哪里拍，征求分享许可。",
    "phrases": [
      [
        "photo",
        "照片"
      ],
      [
        "camera",
        "相机"
      ]
    ],
    "example": "I took this photo in Kyoto. — 这张照片是我在京都拍的。",
    "tip": "拍照用 take，过去用 took。指出一张用 this，多张用 these。换个城市说一遍。",
    "practice": {
      "listen": {
        "source": "My brother took the photo. I lent him my camera.",
        "prompt": "谁拍的照片？",
        "options": [
          "说话人",
          "哥哥",
          "朋友"
        ],
        "answer": "哥哥"
      },
      "speak": {
        "prompt": "告诉朋友这张照片是昨天拍的，说清是你拍的。",
        "model": "I took this photo yesterday.",
        "criteria": "明确拍照人、这张照片和昨天。"
      },
      "read": {
        "source": "Lake album: May, Kyoto. June, Osaka. July, Tokyo.",
        "prompt": "大阪照片是几月的？",
        "options": [
          "六月",
          "七月",
          "五月"
        ],
        "answer": "六月"
      },
      "write": {
        "prompt": "告诉同伴你在大阪拍了这张照片。用 took 和 this。",
        "answers": [
          "I took this photo in Osaka.",
          "I took this picture in Osaka."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "You can share the mountain photo, but keep the family photo private.",
        "prompt": "允许分享哪张？",
        "options": [
          "全家福",
          "两张都可以",
          "山景"
        ],
        "answer": "山景"
      },
      "speak": {
        "prompt": "问朋友能否把这张照片发给姐姐。",
        "model": "Can I send this photo to my sister?",
        "criteria": "要征得同意，说明照片和接收人。"
      },
      "read": {
        "source": "Please send only the beach photo to our group. Keep the rest private.",
        "prompt": "群里应发哪张？",
        "options": [
          "家庭照",
          "山景",
          "海边"
        ],
        "answer": "海边"
      },
      "write": {
        "prompt": "问朋友能把这张照片发给妈妈吗。用 Can I 和 send。",
        "answers": [
          "Can I send this photo to my mom?",
          "Can I send this picture to my mother?",
          "Can I send this photo to my mother?",
          "Can I send this photo to my mum?"
        ]
      }
    }
  },
  {
    "id": "en-34-film",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "聊观影感受",
    "goal": "区别故事和音乐的评价，用过去式表达感受。",
    "phrases": [
      [
        "movie",
        "电影"
      ],
      [
        "interesting",
        "有趣的"
      ]
    ],
    "example": "The movie was interesting. — 电影很有趣。",
    "tip": "一个对象用 was，多个用 were。试把一部电影换成两部电影。",
    "practice": {
      "listen": {
        "source": "The story was short, but the music was beautiful.",
        "prompt": "什么被称赞为优美？",
        "options": [
          "画面",
          "音乐",
          "故事"
        ],
        "answer": "音乐"
      },
      "speak": {
        "prompt": "告诉朋友故事很有趣，但很长。",
        "model": "The story was interesting but long.",
        "criteria": "同时表达有趣和长，指过去看的故事。"
      },
      "read": {
        "source": "Film club: The first movie was funny. The second was scary.",
        "prompt": "哪部吓人？",
        "options": [
          "第二部",
          "第一部",
          "两部"
        ],
        "answer": "第二部"
      },
      "write": {
        "prompt": "告诉同学电影很长，指刚看完的那部。用 movie 和过去式。",
        "answers": [
          "The movie was long.",
          "That movie was long.",
          "It was a long movie."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The first movie was boring. The second was much better.",
        "prompt": "更喜欢哪一部？",
        "options": [
          "第一部",
          "第二部",
          "一样喜欢"
        ],
        "answer": "第二部"
      },
      "speak": {
        "prompt": "问朋友昨天看的电影有趣吗。",
        "model": "Was the movie interesting yesterday?",
        "criteria": "口头提问，有昨天和有趣两个信息。"
      },
      "read": {
        "source": "I loved the music, but the ending was sad.",
        "prompt": "哪一部分让人难过？",
        "options": [
          "开头",
          "音乐",
          "结尾"
        ],
        "answer": "结尾"
      },
      "write": {
        "prompt": "告诉朋友两部电影都很有趣。用 both 和 interesting。",
        "answers": [
          "Both movies were interesting.",
          "Both of the movies were interesting.",
          "Both of those movies were interesting."
        ]
      }
    }
  },
  {
    "id": "en-35-class",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "复盘第一堂课",
    "goal": "区分已经学过和还没学过的内容，描述上课体验。",
    "phrases": [
      [
        "lesson",
        "课"
      ],
      [
        "difficult",
        "难的"
      ]
    ],
    "example": "The first lesson was difficult. — 第一堂课很难。",
    "tip": "学了用 learned，没学用 didn't learn。用这两种形式说说昨天的课。",
    "practice": {
      "listen": {
        "source": "We learned five words and wrote two sentences.",
        "prompt": "写了几句话？",
        "options": [
          "五句",
          "两句",
          "七句"
        ],
        "answer": "两句"
      },
      "speak": {
        "prompt": "告诉老师昨天学了三个新词。",
        "model": "I learned three new words yesterday.",
        "criteria": "提到昨天、三个和新词。"
      },
      "read": {
        "source": "Monday: reading. Tuesday: writing. Friday: speaking.",
        "prompt": "哪天练写作？",
        "options": [
          "周一",
          "周五",
          "周二"
        ],
        "answer": "周二"
      },
      "write": {
        "prompt": "给同学写昨天学了两个新词。用 learned 或 learnt，数字拼写。",
        "answers": [
          "I learned two new words yesterday.",
          "I learnt two new words yesterday.",
          "Yesterday I learned two new words."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Reading was easy. Writing was hard, so I practiced again.",
        "prompt": "为什么又练了一遍？",
        "options": [
          "听不清",
          "写很难",
          "读很难"
        ],
        "answer": "写很难"
      },
      "speak": {
        "prompt": "向同伴说明昨天的课并不难。",
        "model": "Yesterday's lesson wasn't difficult.",
        "criteria": "说明昨天的课，正确表达不难。"
      },
      "read": {
        "source": "I learned the words, but I haven't learned the grammar yet.",
        "prompt": "哪项还没学？",
        "options": [
          "单词",
          "两项都没学",
          "语法"
        ],
        "answer": "语法"
      },
      "write": {
        "prompt": "给朋友写今天的课很简单。用 lesson 和 easy 的过去表达。",
        "answers": [
          "Today's lesson was easy.",
          "The lesson was easy today.",
          "Today’s lesson was easy."
        ]
      }
    }
  },
  {
    "id": "en-36-call",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "接电话时说明近况",
    "goal": "听出对方在做什么，约定回电。",
    "phrases": [
      [
        "call back",
        "回电话"
      ],
      [
        "meeting",
        "会议"
      ]
    ],
    "example": "I'm in a meeting. — 我正在开会。",
    "tip": "正在做事用 am 加动词 ing。承诺稍后再做用 will。换成开车后回电。",
    "practice": {
      "listen": {
        "source": "I'm driving now. I'll call you after lunch.",
        "prompt": "何时回电？",
        "options": [
          "午饭前",
          "午饭后",
          "开车时"
        ],
        "answer": "午饭后"
      },
      "speak": {
        "prompt": "告诉同事正在吃饭，稍后回电话。",
        "model": "I'm eating now. I'll call back later.",
        "criteria": "说出正在吃饭和稍后回电。"
      },
      "read": {
        "source": "At my desk until noon. In a meeting from two to four.",
        "prompt": "下午三点在做什么？",
        "options": [
          "在工位",
          "开会",
          "吃饭"
        ],
        "answer": "开会"
      },
      "write": {
        "prompt": "告诉朋友自己现在正在工作。用 work 的进行时，写出现在。",
        "answers": [
          "I'm working now.",
          "I’m working now.",
          "I am working now.",
          "I'm working right now.",
          "I'm currently working.",
          "I’m working right now.",
          "I’m currently working."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I finished work, but I'm on the train. Please text me.",
        "prompt": "现在在哪里？",
        "options": [
          "电车上",
          "家里",
          "办公室"
        ],
        "answer": "电车上"
      },
      "speak": {
        "prompt": "请同伴晚饭后给你回电话。",
        "model": "Please call me back after dinner.",
        "criteria": "要求回电，约在晚饭后。"
      },
      "read": {
        "source": "Call me before class, not during class. I'll be free at noon.",
        "prompt": "何时要求来电？",
        "options": [
          "只限课后",
          "上课时",
          "课前"
        ],
        "answer": "课前"
      },
      "write": {
        "prompt": "给同事写你会在会议后回电。用 will 和 call back。",
        "answers": [
          "I'll call back after the meeting.",
          "I will call back after the meeting.",
          "I’ll call back after the meeting.",
          "I'll call you back after the meeting.",
          "I’ll call you back after the meeting."
        ]
      }
    }
  },
  {
    "id": "en-37-cooking",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "厨房里分工",
    "goal": "听懂正在做的步骤，告诉家人还要准备什么。",
    "phrases": [
      [
        "cut",
        "切"
      ],
      [
        "wash",
        "洗"
      ]
    ],
    "example": "I'm washing the rice. — 我在洗米。",
    "tip": "cut 写作 cutting，wash 写作 washing。把洗米换成切菜再造句。",
    "practice": {
      "listen": {
        "source": "I'm cutting carrots. Can you wash the tomatoes?",
        "prompt": "请你洗什么？",
        "options": [
          "米",
          "胡萝卜",
          "番茄"
        ],
        "answer": "番茄"
      },
      "speak": {
        "prompt": "告诉家人正在切洋葱，请他们洗米。",
        "model": "I'm cutting onions. Can you wash the rice?",
        "criteria": "自己的动作与对方的任务都清楚。"
      },
      "read": {
        "source": "Kai: wash rice. Emi: cut onions. Dad: make soup.",
        "prompt": "谁切洋葱？",
        "options": [
          "Emi（エミ）",
          "爸爸",
          "凯（Kai）"
        ],
        "answer": "Emi（エミ）"
      },
      "write": {
        "prompt": "告诉室友自己正在切番茄。用 cut 的进行时，番茄用复数。",
        "answers": [
          "I'm cutting tomatoes.",
          "I am cutting tomatoes.",
          "I’m cutting tomatoes.",
          "I'm cutting the tomatoes.",
          "I’m cutting the tomatoes."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I've washed the vegetables. Now I'm making soup.",
        "prompt": "现在做什么？",
        "options": [
          "洗菜",
          "做汤",
          "切菜"
        ],
        "answer": "做汤"
      },
      "speak": {
        "prompt": "告诉家人洗完米了，正在切菜。",
        "model": "I washed the rice. Now I'm cutting vegetables.",
        "criteria": "先完成和正在进行的动作有区别。"
      },
      "read": {
        "source": "Wash the carrots first. Cut them before making the soup.",
        "prompt": "洗完胡萝卜后紧接着做什么？",
        "options": [
          "开始煮汤",
          "切胡萝卜",
          "洗米"
        ],
        "answer": "切胡萝卜"
      },
      "write": {
        "prompt": "告诉室友已经洗了苹果。用 washed 和 the，苹果用复数。",
        "answers": [
          "I washed the apples.",
          "I've washed the apples.",
          "I have washed the apples.",
          "I already washed the apples.",
          "I’ve washed the apples."
        ]
      }
    }
  },
  {
    "id": "en-38-chores",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "合租家务",
    "goal": "从轮值表读出谁负责哪一天，说明进度。",
    "phrases": [
      [
        "clean",
        "干净的；打扫"
      ],
      [
        "kitchen",
        "厨房"
      ]
    ],
    "example": "I'm cleaning the kitchen. — 我在打扫厨房。",
    "tip": "正在做用 cleaning，做完了可用 cleaned。改成打扫浴室，再换人称为 we。",
    "practice": {
      "listen": {
        "source": "I cleaned the bathroom. I'm cleaning the hall now.",
        "prompt": "现在打扫哪里？",
        "options": [
          "浴室",
          "走廊",
          "厨房"
        ],
        "answer": "走廊"
      },
      "speak": {
        "prompt": "告诉室友你昨天打扫了厨房。",
        "model": "I cleaned the kitchen yesterday.",
        "criteria": "明确昨天、厨房和已完成。"
      },
      "read": {
        "source": "Kitchen duty: Sam on Monday, Kim on Tuesday, Lee on Friday.",
        "prompt": "周二谁值日？",
        "options": [
          "Lee",
          "Kim",
          "Sam"
        ],
        "answer": "Kim"
      },
      "write": {
        "prompt": "告诉室友你正在打扫自己的房间。用 my 和进行时。",
        "answers": [
          "I'm cleaning my room.",
          "I am cleaning my room.",
          "I’m cleaning my room.",
          "I'm cleaning my room now.",
          "I’m cleaning my room now."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "It's my turn to clean today. Your turn is tomorrow.",
        "prompt": "听话人哪天打扫？",
        "options": [
          "昨天",
          "明天",
          "今天"
        ],
        "answer": "明天"
      },
      "speak": {
        "prompt": "向室友确认今天是否轮到你自己打扫。",
        "model": "Is it my turn to clean today?",
        "criteria": "确认今天和自己是否轮值。"
      },
      "read": {
        "source": "The hall is clean. The kitchen still needs work. Leave the bathroom for tomorrow.",
        "prompt": "哪里已打扫完？",
        "options": [
          "浴室",
          "走廊",
          "厨房"
        ],
        "answer": "走廊"
      },
      "write": {
        "prompt": "告诉室友你们昨天打扫了走廊。用 we 和 hall。",
        "answers": [
          "We cleaned the hall yesterday.",
          "Yesterday we cleaned the hall.",
          "Yesterday, we cleaned the hall."
        ]
      }
    }
  },
  {
    "id": "en-39-pickup",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "接人时辨认衣着",
    "goal": "通过衣服特征找到人，并核实身份。",
    "phrases": [
      [
        "wear",
        "穿上衣"
      ],
      [
        "jacket",
        "夹克"
      ]
    ],
    "example": "I'm wearing a blue jacket. — 我穿着蓝夹克。",
    "tip": "穿着用 be wearing，单数夹克前加 a。把自己换成妹妹时注意 be 的变化。",
    "practice": {
      "listen": {
        "source": "My sister is wearing a red jacket and carrying a black bag.",
        "prompt": "夹克什么颜色？",
        "options": [
          "红色",
          "蓝色",
          "黑色"
        ],
        "answer": "红色"
      },
      "speak": {
        "prompt": "告诉接站的人你穿白衬衫。",
        "model": "I'm wearing a white shirt.",
        "criteria": "明确自己、白色与衬衫。"
      },
      "read": {
        "source": "Find Ben in a green shirt. His brother has a blue shirt.",
        "prompt": "Ben 穿什么颜色？",
        "options": [
          "蓝色",
          "红色",
          "绿色"
        ],
        "answer": "绿色"
      },
      "write": {
        "prompt": "告诉朋友你穿着黑夹克。用 wear 的进行时。",
        "answers": [
          "I'm wearing a black jacket.",
          "I am wearing a black jacket.",
          "I’m wearing a black jacket."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The man in blue shoes is my dad. I'm wearing white shoes.",
        "prompt": "谁穿蓝鞋？",
        "options": [
          "说话人",
          "两人都穿",
          "爸爸"
        ],
        "answer": "爸爸"
      },
      "speak": {
        "prompt": "问同伴穿红夹克的人是不是他哥哥。",
        "model": "Is the person in the red jacket your brother?",
        "criteria": "用颜色和衣物指人，询问关系。"
      },
      "read": {
        "source": "Mia has red shoes and a white bag. Eva has a red bag and black shoes.",
        "prompt": "谁拿着红色的包？",
        "options": [
          "Eva",
          "Mia",
          "两人"
        ],
        "answer": "Eva"
      },
      "write": {
        "prompt": "告诉朋友你妹妹穿着黑鞋。用 my sister 和 wearing。",
        "answers": [
          "My sister is wearing black shoes.",
          "My younger sister is wearing black shoes.",
          "My sister's wearing black shoes.",
          "My sister’s wearing black shoes."
        ]
      }
    }
  },
  {
    "id": "en-40-queue",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "排队和等位",
    "goal": "问清还要等多久，转告同伴队伍进度。",
    "phrases": [
      [
        "line",
        "队伍"
      ],
      [
        "wait",
        "等待"
      ]
    ],
    "example": "We're waiting in line. — 我们在排队。",
    "tip": "How long 问时长，How many 问人数。把还有多少人改成还要等多久。",
    "practice": {
      "listen": {
        "source": "There are three people ahead of us. The wait is ten minutes.",
        "prompt": "还需等几分钟？",
        "options": [
          "三分钟",
          "十分钟",
          "十三分钟"
        ],
        "answer": "十分钟"
      },
      "speak": {
        "prompt": "向店员询问还要等几分钟。",
        "model": "How many more minutes do we need to wait?",
        "criteria": "明确要问剩余分钟数。"
      },
      "read": {
        "source": "Ticket 8: ready. Ticket 9: next. Ticket 10: please wait.",
        "prompt": "下一个号码是几号？",
        "options": [
          "八号",
          "十号",
          "九号"
        ],
        "answer": "九号"
      },
      "write": {
        "prompt": "告诉朋友我们还要等五分钟。用 wait 和 five more minutes。",
        "answers": [
          "We need to wait five more minutes.",
          "We have to wait five more minutes.",
          "We'll wait five more minutes.",
          "We must wait five more minutes.",
          "We’ll wait five more minutes."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The line outside is long. Only two people are waiting inside.",
        "prompt": "里面有几人在等？",
        "options": [
          "两人",
          "三人",
          "没有人"
        ],
        "answer": "两人"
      },
      "speak": {
        "prompt": "告诉同伴你在外面排队。",
        "model": "I'm waiting in line outside.",
        "criteria": "正在排队且位置在室外。"
      },
      "read": {
        "source": "Queue A: six people. Queue B: four people. Queue C: closed.",
        "prompt": "开放队伍中哪队短？",
        "options": [
          "A",
          "C",
          "B"
        ],
        "answer": "B"
      },
      "write": {
        "prompt": "问朋友前面还有几个人。用 How many 和 ahead of us。",
        "answers": [
          "How many people are ahead of us?",
          "How many people are there ahead of us?"
        ]
      }
    }
  },
  {
    "id": "en-41-routes",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "比较出行路线",
    "goal": "比较时间与费用，说明选择依据。",
    "phrases": [
      [
        "faster",
        "更快"
      ],
      [
        "cheaper",
        "更便宜"
      ]
    ],
    "example": "The train is faster than the bus. — 电车比公交车快。",
    "tip": "比较用形容词比较级加 than。fast 变 faster，cheap 变 cheaper。交换交通工具再说。",
    "practice": {
      "listen": {
        "source": "The bus is cheaper, but the train saves ten minutes.",
        "prompt": "想省时间选什么？",
        "options": [
          "电车",
          "用时一样",
          "公交车"
        ],
        "answer": "电车"
      },
      "speak": {
        "prompt": "告诉朋友公交车比电车便宜。",
        "model": "The bus is cheaper than the train.",
        "criteria": "比较两种车，便宜的一方是公交车。"
      },
      "read": {
        "source": "Bus to town: 35 minutes. Train: 20 minutes. Taxi: 25 minutes.",
        "prompt": "哪种最快？",
        "options": [
          "公交车",
          "电车",
          "出租车"
        ],
        "answer": "电车"
      },
      "write": {
        "prompt": "告诉朋友出租车比公交车快。用 the taxi 和比较级。",
        "answers": [
          "The taxi is faster than the bus.",
          "The taxi is quicker than the bus."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Walking takes twenty minutes. By bike it takes only ten.",
        "prompt": "骑车要多久？",
        "options": [
          "十分钟",
          "二十分钟",
          "三十分钟"
        ],
        "answer": "十分钟"
      },
      "speak": {
        "prompt": "向朋友确认骑车是否比走路快。",
        "model": "Is cycling faster than walking?",
        "criteria": "问句比较骑车和步行的速度。"
      },
      "read": {
        "source": "Train: 500 yen. Bus: 300 yen. Bike rental: 200 yen.",
        "prompt": "哪种最省钱？",
        "options": [
          "公交车",
          "租自行车",
          "电车"
        ],
        "answer": "租自行车"
      },
      "write": {
        "prompt": "告诉朋友电车比出租车便宜。用 the train 和 than。",
        "answers": [
          "The train is cheaper than the taxi.",
          "The train is cheaper than a taxi.",
          "The train is less expensive than a taxi."
        ]
      }
    }
  },
  {
    "id": "en-42-rooms",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "挑选合租房间",
    "goal": "比较房间大小、采光与安静程度。",
    "phrases": [
      [
        "quiet",
        "安静"
      ],
      [
        "bright",
        "明亮"
      ]
    ],
    "example": "This room is brighter. — 这间更明亮。",
    "tip": "bright 变 brighter，quiet 可用 quieter。对比 this room 和 that room，换优点再说。",
    "practice": {
      "listen": {
        "source": "The front room is bigger, but the back room is quieter.",
        "prompt": "想避开噪音选哪间？",
        "options": [
          "前面那间",
          "两间一样",
          "里面那间"
        ],
        "answer": "里面那间"
      },
      "speak": {
        "prompt": "向房东提出想看一间安静的房间。",
        "model": "I'd like to see a quiet room.",
        "criteria": "提出看房请求，强调安静。"
      },
      "read": {
        "source": "Room A: large, dark. Room B: small, sunny. Room C: small, dark.",
        "prompt": "哪间日照好？",
        "options": [
          "B",
          "A",
          "C"
        ],
        "answer": "B"
      },
      "write": {
        "prompt": "告诉室友这间房更安静。用 this room 和比较级。",
        "answers": [
          "This room is quieter.",
          "This room's quieter.",
          "This room’s quieter."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The room upstairs is bright, but there's no closet.",
        "prompt": "楼上的房间缺什么？",
        "options": [
          "采光",
          "壁橱",
          "窗户"
        ],
        "answer": "壁橱"
      },
      "speak": {
        "prompt": "问房东有没有更大的房间。",
        "model": "Do you have a bigger room?",
        "criteria": "询问可用房间，要求更大。"
      },
      "read": {
        "source": "East room: desk included. West room: bed only. North room: no furniture.",
        "prompt": "哪间有书桌？",
        "options": [
          "北边",
          "东边",
          "西边"
        ],
        "answer": "东边"
      },
      "write": {
        "prompt": "给房东留言，想看明亮的房间。用 would like 和 bright。",
        "answers": [
          "I'd like to see a bright room.",
          "I would like to see a bright room.",
          "I’d like to see a bright room."
        ]
      }
    }
  },
  {
    "id": "en-43-size",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "试穿后换尺码",
    "goal": "表达太紧、太长并要求换另一件。",
    "phrases": [
      [
        "too small",
        "太小"
      ],
      [
        "try on",
        "试穿"
      ]
    ],
    "example": "This shirt is too small. — 这件衬衫太小。",
    "tip": "too 加形容词表示超出所需。要更大的用 bigger，要更小的用 smaller。",
    "practice": {
      "listen": {
        "source": "The jacket fits, but the shirt is too big.",
        "prompt": "什么太大了？",
        "options": [
          "夹克",
          "衬衫",
          "两件都大"
        ],
        "answer": "衬衫"
      },
      "speak": {
        "prompt": "问能否试穿小一点的衬衫。",
        "model": "Can I try on a smaller shirt?",
        "criteria": "请求试穿，指定小一点的衬衫。"
      },
      "read": {
        "source": "Blue coat: sleeves too short. Black coat: too heavy. Gray coat: fits well.",
        "prompt": "哪个颜色合适？",
        "options": [
          "灰色",
          "蓝色",
          "黑色"
        ],
        "answer": "灰色"
      },
      "write": {
        "prompt": "告诉店员这件夹克太大。用 this 和 too。",
        "answers": [
          "This jacket is too big.",
          "This jacket is too large.",
          "This jacket's too big.",
          "This jacket’s too big."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The shoes are too tight. Do you have a larger size?",
        "prompt": "顾客想怎么换？",
        "options": [
          "换大",
          "换小",
          "只换颜色"
        ],
        "answer": "换大"
      },
      "speak": {
        "prompt": "告诉店员裤子太长，想看短一点的。",
        "model": "These pants are too long. Do you have shorter ones?",
        "criteria": "先说明裤长问题，再要短一点的。"
      },
      "read": {
        "source": "Size guide: Small is out of stock. Medium and large are available.",
        "prompt": "哪个尺码没有了？",
        "options": [
          "S",
          "L",
          "M"
        ],
        "answer": "S"
      },
      "write": {
        "prompt": "问店员可以试穿这件外套吗。用 Can I 和 coat。",
        "answers": [
          "Can I try on this coat?",
          "Can I try this coat on?",
          "Can I try on this coat, please?"
        ]
      }
    }
  },
  {
    "id": "en-44-menu",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "比较午餐套餐",
    "goal": "看懂套餐内容和另付费用，向朋友推荐。",
    "phrases": [
      [
        "set meal",
        "套餐"
      ],
      [
        "salad",
        "沙拉"
      ]
    ],
    "example": "This set meal includes soup. — 这个套餐含汤。",
    "tip": "单个套餐用 includes，提问用 Does 加 include。把汤换成饮料，分别说陈述句和问句。",
    "practice": {
      "listen": {
        "source": "Lunch comes with tea. Coffee costs extra.",
        "prompt": "哪种饮料要另付钱？",
        "options": [
          "咖啡",
          "两种都要",
          "茶"
        ],
        "answer": "咖啡"
      },
      "speak": {
        "prompt": "向服务员问午餐是否包含汤。",
        "model": "Does lunch include soup?",
        "criteria": "问的是午餐价格是否包括汤。"
      },
      "read": {
        "source": "A: rice and soup. B: rice and salad. C: noodles and tea.",
        "prompt": "想吃米饭和沙拉选哪份？",
        "options": [
          "A",
          "C",
          "B"
        ],
        "answer": "B"
      },
      "write": {
        "prompt": "问店员这个套餐包含沙拉吗。用 Does 和 this set meal。",
        "answers": [
          "Does this set meal include salad?",
          "Does this set meal include a salad?"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The fish set is cheaper. The chicken set comes with dessert.",
        "prompt": "哪份带甜点？",
        "options": [
          "鱼套餐",
          "鸡肉套餐",
          "两份都有"
        ],
        "answer": "鸡肉套餐"
      },
      "speak": {
        "prompt": "告诉朋友鱼套餐更便宜，但不带甜点。",
        "model": "The fish set is cheaper, but dessert isn't included.",
        "criteria": "比较价格并说明没有甜点。"
      },
      "read": {
        "source": "Kids' lunch: juice included. Adult lunch: drinks cost extra.",
        "prompt": "哪份饮料需另付？",
        "options": [
          "成人餐",
          "都要付",
          "儿童餐"
        ],
        "answer": "成人餐"
      },
      "write": {
        "prompt": "告诉朋友午餐含咖啡。用 lunch 和 include 的正确形式。",
        "answers": [
          "Lunch includes coffee.",
          "The lunch includes coffee.",
          "Lunch includes a coffee."
        ]
      }
    }
  },
  {
    "id": "en-45-studyspot",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "挑自习地点",
    "goal": "对比拥挤程度和设施，说明偏好。",
    "phrases": [
      [
        "crowded",
        "拥挤"
      ],
      [
        "library",
        "图书馆"
      ]
    ],
    "example": "The library is less crowded. — 图书馆人比较少。",
    "tip": "less crowded 表示没那么挤，more crowded 表示更挤。换成咖啡馆说两种情况。",
    "practice": {
      "listen": {
        "source": "The cafe is full. There are empty seats at the library.",
        "prompt": "哪里还有座位？",
        "options": [
          "两处都没有",
          "咖啡馆",
          "图书馆"
        ],
        "answer": "图书馆"
      },
      "speak": {
        "prompt": "问朋友图书馆现在挤不挤。",
        "model": "Is the library crowded now?",
        "criteria": "问当前状态，地点清楚。"
      },
      "read": {
        "source": "Study room A has outlets. Room B has a printer. Room C is closed.",
        "prompt": "要给电脑充电去哪间？",
        "options": [
          "A",
          "B",
          "C"
        ],
        "answer": "A"
      },
      "write": {
        "prompt": "告诉同伴咖啡馆更挤。用 the cafe 和 more。",
        "answers": [
          "The cafe is more crowded.",
          "The café is more crowded."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The first floor is noisy. Let's study on the third floor.",
        "prompt": "建议去哪层学习？",
        "options": [
          "三楼",
          "二楼",
          "一楼"
        ],
        "answer": "三楼"
      },
      "speak": {
        "prompt": "说自己更喜欢安静的图书馆。",
        "model": "I prefer the library because it's quiet.",
        "criteria": "表达偏好和理由。"
      },
      "read": {
        "source": "No talking on level two. Use level one for group work.",
        "prompt": "小组讨论去哪层？",
        "options": [
          "一楼",
          "二楼",
          "两层都行"
        ],
        "answer": "一楼"
      },
      "write": {
        "prompt": "问同伴车站现在挤不挤。用 station 和 now。",
        "answers": [
          "Is the station crowded now?",
          "Is the station crowded right now?",
          "Is the train station crowded now?"
        ]
      }
    }
  },
  {
    "id": "en-46-hobby",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "交流兴趣和频率",
    "goal": "说出一周做几次，分清习惯和临时计划。",
    "phrases": [
      [
        "twice a week",
        "每周两次"
      ],
      [
        "swim",
        "游泳"
      ]
    ],
    "example": "I swim twice a week. — 我每周游两次泳。",
    "tip": "一次用 once，两次用 twice，三次用 three times。把游泳换成跑步并改变次数。",
    "practice": {
      "listen": {
        "source": "I swim on Mondays and Fridays. I run on Sundays.",
        "prompt": "哪天跑步？",
        "options": [
          "周日",
          "周一",
          "周五"
        ],
        "answer": "周日"
      },
      "speak": {
        "prompt": "告诉同伴你每周游泳三次。",
        "model": "I swim three times a week.",
        "criteria": "说出游泳、每周和三次。"
      },
      "read": {
        "source": "Music club: practice every Tuesday and Thursday. No weekend practice.",
        "prompt": "每周练几次？",
        "options": [
          "三次",
          "一次",
          "两次"
        ],
        "answer": "两次"
      },
      "write": {
        "prompt": "给同学写你每周跑两次。用 run 和 twice。",
        "answers": [
          "I run twice a week.",
          "I run twice per week.",
          "I run two times a week."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I used to play every day. Now I only play on Saturdays.",
        "prompt": "现在每周几次？",
        "options": [
          "每天",
          "一次",
          "两次"
        ],
        "answer": "一次"
      },
      "speak": {
        "prompt": "问同伴每周跑几次。",
        "model": "How often do you run each week?",
        "criteria": "询问频率，限定每周和跑步。"
      },
      "read": {
        "source": "Pool timetable: evening sessions on Monday and Wednesday. Friday mornings only.",
        "prompt": "哪天只有上午场？",
        "options": [
          "周三",
          "周一",
          "周五"
        ],
        "answer": "周五"
      },
      "write": {
        "prompt": "问朋友每周游几次泳。用 How many times 和 swim。",
        "answers": [
          "How many times a week do you swim?",
          "How many times do you swim a week?",
          "How many times do you swim each week?"
        ]
      }
    }
  },
  {
    "id": "en-47-club",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "加入社团",
    "goal": "说出想参加的活动，询问能否先体验。",
    "phrases": [
      [
        "join",
        "参加"
      ],
      [
        "try",
        "尝试"
      ]
    ],
    "example": "I'd like to join the club. — 我想参加这个社团。",
    "tip": "would like to 后接动词原形。把想加入换成想参观，用 visit。",
    "practice": {
      "listen": {
        "source": "The art club meets on Tuesday. New members can visit on Friday.",
        "prompt": "新人哪天能参观？",
        "options": [
          "周五",
          "周二",
          "周日"
        ],
        "answer": "周五"
      },
      "speak": {
        "prompt": "告诉学长你想参观美术社。",
        "model": "I'd like to visit the art club.",
        "criteria": "明确想先参观，对象为美术社。"
      },
      "read": {
        "source": "Dance club: room 2. Art club: room 5. Music club: hall.",
        "prompt": "音乐社在哪儿？",
        "options": [
          "大厅",
          "五号教室",
          "二号教室"
        ],
        "answer": "大厅"
      },
      "write": {
        "prompt": "给负责人发消息，你想加入音乐社。用 would like 和 music club。",
        "answers": [
          "I'd like to join the music club.",
          "I would like to join the music club.",
          "I’d like to join the music club."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The first class is free. Bring a towel, but you don't need a mat.",
        "prompt": "必须自带什么？",
        "options": [
          "毛巾",
          "垫子",
          "两样都要"
        ],
        "answer": "毛巾"
      },
      "speak": {
        "prompt": "问工作人员可以上一次体验课吗。",
        "model": "Can I try a class?",
        "criteria": "询问许可，表达先体验。"
      },
      "read": {
        "source": "Trial lessons: call by Thursday. Email bookings are closed.",
        "prompt": "怎么预约体验课？",
        "options": [
          "发邮件",
          "打电话",
          "两者都行"
        ],
        "answer": "打电话"
      },
      "write": {
        "prompt": "给负责人发消息问能否参观舞蹈社。用 Can I 和 visit。",
        "answers": [
          "Can I visit the dance club?",
          "Can I visit the dance club, please?",
          "Can I please visit the dance club?"
        ]
      }
    }
  },
  {
    "id": "en-48-picnic",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "一起准备野餐",
    "goal": "分清谁带什么，提出分工和邀请。",
    "phrases": [
      [
        "bring",
        "带去"
      ],
      [
        "drinks",
        "饮料"
      ]
    ],
    "example": "I'll bring the drinks. — 我来带饮料。",
    "tip": "I'll 表示主动承担，Can you 请对方做事。把饮料换成水果再说。",
    "practice": {
      "listen": {
        "source": "I'll bring bread. Can you bring some fruit? Mia has the drinks.",
        "prompt": "你被请托带什么？",
        "options": [
          "面包",
          "饮料",
          "水果"
        ],
        "answer": "水果"
      },
      "speak": {
        "prompt": "主动告诉朋友你会带水果和水。",
        "model": "I'll bring fruit and water.",
        "criteria": "由自己负责，两样东西齐全。"
      },
      "read": {
        "source": "Leo: cups. Ana: plates. Kim: napkins.",
        "prompt": "谁带盘子？",
        "options": [
          "Leo",
          "Kim",
          "Ana"
        ],
        "answer": "Ana"
      },
      "write": {
        "prompt": "发消息告诉大家你会带面包和水。用 will 或缩写，面包在前。",
        "answers": [
          "I'll bring bread and water.",
          "I will bring bread and water.",
          "I’ll bring bread and water.",
          "I'll bring the bread and water.",
          "I’ll bring the bread and water."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "We have enough cups, but we need more plates.",
        "prompt": "还缺什么？",
        "options": [
          "杯子",
          "盘子",
          "都有富余"
        ],
        "answer": "盘子"
      },
      "speak": {
        "prompt": "问同伴能否带几个盘子来。",
        "model": "Can you bring some plates?",
        "criteria": "向同伴提出带盘子来的请求。"
      },
      "read": {
        "source": "Update: don't bring ice. We need two bags of fruit and three bottles of water.",
        "prompt": "水需要几瓶？",
        "options": [
          "零瓶",
          "两瓶",
          "三瓶"
        ],
        "answer": "三瓶"
      },
      "write": {
        "prompt": "请同伴带些杯子来。用 Can you 和 some。",
        "answers": [
          "Can you bring some cups?",
          "Can you please bring some cups?",
          "Can you bring some cups, please?"
        ]
      }
    }
  },
  {
    "id": "en-49-trip",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "安排短途出游",
    "goal": "说明打算去哪里、什么时候返回。",
    "phrases": [
      [
        "next week",
        "下周"
      ],
      [
        "plan",
        "计划"
      ]
    ],
    "example": "I'm going to visit Kyoto next week. — 我打算下周去京都。",
    "tip": "be going to 加动词原形表示计划。将 visit 换成 leave，补上出发时间。",
    "practice": {
      "listen": {
        "source": "We're leaving on Friday morning and coming back on Sunday night.",
        "prompt": "什么时候回来？",
        "options": [
          "周日早上",
          "周五早上",
          "周日晚上"
        ],
        "answer": "周日晚上"
      },
      "speak": {
        "prompt": "告诉朋友你打算周六去大阪。",
        "model": "I'm going to visit Osaka on Saturday.",
        "criteria": "计划去大阪，日期为周六。"
      },
      "read": {
        "source": "Day one: lake. Day two: castle. Day three: market before departure.",
        "prompt": "哪天去城堡？",
        "options": [
          "第三天",
          "第一天",
          "第二天"
        ],
        "answer": "第二天"
      },
      "write": {
        "prompt": "告诉朋友你打算下周去东京。用 going to visit。",
        "answers": [
          "I'm going to visit Tokyo next week.",
          "I am going to visit Tokyo next week.",
          "I’m going to visit Tokyo next week.",
          "Next week I'm going to visit Tokyo.",
          "Next week I’m going to visit Tokyo."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "We planned to leave at eight, but the bus now leaves at nine.",
        "prompt": "新的出发时间？",
        "options": [
          "九点",
          "八点",
          "十点"
        ],
        "answer": "九点"
      },
      "speak": {
        "prompt": "问同伴打算什么时候回来。",
        "model": "When are you planning to come back?",
        "criteria": "询问返回时间，语气表明是计划。"
      },
      "read": {
        "source": "Sunday: check out at ten. Lunch at noon. Return train at two.",
        "prompt": "回程电车几点开？",
        "options": [
          "十点",
          "十二点",
          "两点"
        ],
        "answer": "两点"
      },
      "write": {
        "prompt": "告诉朋友你打算周一回家。用 going to 和 home。",
        "answers": [
          "I'm going to go home on Monday.",
          "I am going to go home on Monday.",
          "I'm going to return home on Monday.",
          "I'm going to come home on Monday.",
          "I am going to return home on Monday.",
          "I'm going to head home on Monday.",
          "I’m going to go home on Monday.",
          "I’m going to return home on Monday.",
          "I’m going to come home on Monday.",
          "I’m going to head home on Monday."
        ]
      }
    }
  },
  {
    "id": "en-50-gift",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "合选生日礼物",
    "goal": "弄清收礼人的喜好和预算，提出建议。",
    "phrases": [
      [
        "gift",
        "礼物"
      ],
      [
        "birthday",
        "生日"
      ]
    ],
    "example": "Let's buy a gift for Mia. — 我们给米娅买礼物吧。",
    "tip": "buy something for someone 指给谁买东西，也可以说 buy someone something。试给爸爸买一本书。",
    "practice": {
      "listen": {
        "source": "Sam likes music, but he already has these headphones. Let's get a book.",
        "prompt": "最后建议送什么？",
        "options": [
          "耳机",
          "书",
          "唱片"
        ],
        "answer": "书"
      },
      "speak": {
        "prompt": "提议为爸爸买一本书。",
        "model": "Let's buy a book for Dad.",
        "criteria": "建议采购，收礼人和礼物明确。"
      },
      "read": {
        "source": "Our budget is 20 dollars. Scarf: 18. Bag: 25. Watch: 30.",
        "prompt": "预算内能买哪样？",
        "options": [
          "手表",
          "围巾",
          "包"
        ],
        "answer": "围巾"
      },
      "write": {
        "prompt": "提议给妈妈买花。用 Let's 和 flowers。",
        "answers": [
          "Let's buy flowers for Mom.",
          "Let's buy Mom flowers.",
          "Let’s buy flowers for Mom.",
          "Let's buy some flowers for Mum.",
          "Let's buy some flowers for Mom.",
          "Let's buy flowers for Mum.",
          "Let's buy Mum flowers.",
          "Let’s buy Mom flowers.",
          "Let’s buy some flowers for Mum.",
          "Let’s buy some flowers for Mom.",
          "Let’s buy flowers for Mum.",
          "Let’s buy Mum flowers."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Her birthday is on Monday, but the party is on Saturday.",
        "prompt": "聚会是哪天？",
        "options": [
          "周日",
          "周六",
          "周一"
        ],
        "answer": "周六"
      },
      "speak": {
        "prompt": "问朋友想要什么生日礼物。",
        "model": "What would you like for your birthday?",
        "criteria": "询问愿望，点明生日。"
      },
      "read": {
        "source": "Please sign the card by Friday. I'll buy the gift on Thursday.",
        "prompt": "最迟何时签卡片？",
        "options": [
          "周六",
          "周五",
          "周四"
        ],
        "answer": "周五"
      },
      "write": {
        "prompt": "告诉朋友昨天给妹妹买了包。用 bought 和 my sister。",
        "answers": [
          "I bought a bag for my sister yesterday.",
          "I bought my sister a bag yesterday.",
          "I bought a bag for my younger sister yesterday.",
          "Yesterday I bought my sister a bag."
        ]
      }
    }
  },
  {
    "id": "en-51-shift",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "协商换班",
    "goal": "核对原排班和换班后的时间，确认谁接手。",
    "phrases": [
      [
        "shift",
        "班次"
      ],
      [
        "switch",
        "交换、轮换"
      ]
    ],
    "example": "Can we switch shifts? — 我们能换班吗？",
    "tip": "Can you work 问对方能否上班，I can work 表示自己可以。替换日期和时段。",
    "practice": {
      "listen": {
        "source": "I was on the morning shift. Now I'm working tonight.",
        "prompt": "改完后何时上班？",
        "options": [
          "今早",
          "今晚",
          "明早"
        ],
        "answer": "今晚"
      },
      "speak": {
        "prompt": "向同事提出把周六的班换到周日。",
        "model": "Can I work on Sunday instead of Saturday?",
        "criteria": "指出原来周六，希望改成周日。"
      },
      "read": {
        "source": "Morning: Jo. Afternoon: Lin. Night: Ken.",
        "prompt": "谁上夜班？",
        "options": [
          "Ken",
          "Lin",
          "Jo"
        ],
        "answer": "Ken"
      },
      "write": {
        "prompt": "告诉同事你周五能上班。用 can 和 work。",
        "answers": [
          "I can work on Friday.",
          "I can work Friday.",
          "On Friday I can work."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I can cover for you on Monday, but not on Tuesday.",
        "prompt": "哪天可以代班？",
        "options": [
          "周一",
          "周二",
          "两天"
        ],
        "answer": "周一"
      },
      "speak": {
        "prompt": "说明你明天早上不能上班，晚上可以。",
        "model": "I can't work tomorrow morning, but I can work tomorrow night.",
        "criteria": "明确明天的两个时段和各自可行性。"
      },
      "read": {
        "source": "Update: Eva has taken Tom's Friday shift. Tom will work on Sunday.",
        "prompt": "周五最终谁上班？",
        "options": [
          "两人",
          "Tom",
          "Eva"
        ],
        "answer": "Eva"
      },
      "write": {
        "prompt": "问同事周二能上班吗。用 Can you 和 work。",
        "answers": [
          "Can you work on Tuesday?",
          "Can you work Tuesday?",
          "Can you work on Tuesday, please?"
        ]
      }
    }
  },
  {
    "id": "en-52-deadline",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "商量延期",
    "goal": "辨认截止时间和新的提交安排，礼貌请求延期。",
    "phrases": [
      [
        "deadline",
        "截止时间"
      ],
      [
        "submit",
        "提交"
      ]
    ],
    "example": "Can I submit it tomorrow? — 可以明天交吗？",
    "tip": "by Friday 包括周五当天，before Friday 要早于周五。换成周一，分别说两种期限。",
    "practice": {
      "listen": {
        "source": "The deadline was Friday. Now it's Monday at noon.",
        "prompt": "新的期限是？",
        "options": [
          "周一晚上",
          "周一中午",
          "周五中午"
        ],
        "answer": "周一中午"
      },
      "speak": {
        "prompt": "问老师能否周五提交报告。",
        "model": "Can I submit the report on Friday?",
        "criteria": "征得同意，说明周五和报告。"
      },
      "read": {
        "source": "Please send the title by Tuesday and the full report by Thursday.",
        "prompt": "完整报告最晚哪天交？",
        "options": [
          "周二",
          "周三",
          "周四"
        ],
        "answer": "周四"
      },
      "write": {
        "prompt": "告诉老师你会在周五前交报告，含周五当天。用 will、submit 和 by。",
        "answers": [
          "I'll submit the report by Friday.",
          "I will submit the report by Friday.",
          "I’ll submit the report by Friday."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "Send the draft tonight. The final version can wait until next week.",
        "prompt": "今晚要交哪份？",
        "options": [
          "草稿",
          "两份",
          "终稿"
        ],
        "answer": "草稿"
      },
      "speak": {
        "prompt": "说明今晚不能提交，请求改到明天早上。",
        "model": "I can't submit it tonight. Is tomorrow morning okay?",
        "criteria": "说明今晚不行并征询明早是否可行。"
      },
      "read": {
        "source": "The office closes at five. Online forms are accepted until eight tonight.",
        "prompt": "线上最晚几点提交？",
        "options": [
          "五点",
          "八点",
          "六点"
        ],
        "answer": "八点"
      },
      "write": {
        "prompt": "问老师可否周一交草稿。用 Can I 和 draft。",
        "answers": [
          "Can I submit the draft on Monday?",
          "Can I turn in the draft on Monday?",
          "Can I hand in the draft on Monday?"
        ]
      }
    }
  },
  {
    "id": "en-53-address",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "纠正送货地址",
    "goal": "区分旧地址和新地址，确认楼层及房号。",
    "phrases": [
      [
        "address",
        "地址"
      ],
      [
        "floor",
        "楼层"
      ]
    ],
    "example": "The address has changed. — 地址变了。",
    "tip": "on 用于楼层，in 用于房间。把 on the second floor 改成在三号房间。",
    "practice": {
      "listen": {
        "source": "It's room fifteen, not fifty. The building is next to the bank.",
        "prompt": "正确房号是多少？",
        "options": [
          "15",
          "5",
          "50"
        ],
        "answer": "15"
      },
      "speak": {
        "prompt": "向快递员说明你在二楼，不在一楼。",
        "model": "I'm on the second floor, not the first.",
        "criteria": "给出正确楼层并排除错误楼层。"
      },
      "read": {
        "source": "Old address: 14 Park Road. New address: 40 Park Road. Use the side door.",
        "prompt": "新地址门牌号是？",
        "options": [
          "40",
          "4",
          "14"
        ],
        "answer": "40"
      },
      "write": {
        "prompt": "告诉快递员你在三楼。用 I 和序数词拼写。",
        "answers": [
          "I'm on the third floor.",
          "I am on the third floor.",
          "I’m on the third floor."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "The room number is right, but the building should be B, not D.",
        "prompt": "要送到哪栋？",
        "options": [
          "两栋都送",
          "D",
          "B"
        ],
        "answer": "B"
      },
      "speak": {
        "prompt": "请对方再确认一次地址。",
        "model": "Could you check the address again?",
        "criteria": "礼貌请对方重新核实地址。"
      },
      "read": {
        "source": "Send the box to room 6. Send the letter to room 9.",
        "prompt": "信送到几号房？",
        "options": [
          "9",
          "两个房间",
          "6"
        ],
        "answer": "9"
      },
      "write": {
        "prompt": "告诉快递员你在八号房。用 room，房号用英文。",
        "answers": [
          "I'm in room eight.",
          "I am in room eight.",
          "I’m in room eight."
        ]
      }
    }
  },
  {
    "id": "en-54-orderfix",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "纠正错单",
    "goal": "对照订单和实物，指出差错并要求更换。",
    "phrases": [
      [
        "order",
        "点餐、下单"
      ],
      [
        "instead of",
        "代替"
      ]
    ],
    "example": "I ordered tea, not coffee. — 我点的是茶，不是咖啡。",
    "tip": "I ordered 说明原订单，I got 表示实际拿到的。交换两种饮料，看看意思怎样变。",
    "practice": {
      "listen": {
        "source": "I ordered two sandwiches, but I only got one.",
        "prompt": "还缺几份？",
        "options": [
          "两份",
          "一份",
          "三份"
        ],
        "answer": "一份"
      },
      "speak": {
        "prompt": "向服务员说明点了汤却收到沙拉。",
        "model": "I ordered soup, but I got a salad.",
        "criteria": "说清原订单和实收，方向不能颠倒。"
      },
      "read": {
        "source": "Receipt: one tea, two coffees. Tray: one tea, one coffee.",
        "prompt": "缺哪种饮料？",
        "options": [
          "都不缺",
          "茶",
          "咖啡"
        ],
        "answer": "咖啡"
      },
      "write": {
        "prompt": "给店员留言，你点了两杯茶。用 ordered 和 cups，数字用 two 或 2。",
        "answers": [
          "I ordered two cups of tea.",
          "I ordered 2 cups of tea."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "I asked for cold milk. This milk is hot. Could you change it?",
        "prompt": "原来想要什么？",
        "options": [
          "热茶",
          "热牛奶",
          "冷牛奶"
        ],
        "answer": "冷牛奶"
      },
      "speak": {
        "prompt": "向店员说明想要冷饮，请换掉热饮。",
        "model": "I wanted a cold drink. Could you replace this hot one?",
        "criteria": "冷热差别明确，并提出更换。"
      },
      "read": {
        "source": "We can replace the soup now. A new sandwich will take ten minutes.",
        "prompt": "什么能马上换？",
        "options": [
          "汤",
          "三明治",
          "两样"
        ],
        "answer": "汤"
      },
      "write": {
        "prompt": "请店员把咖啡换成茶。用 Could you 和 replace。",
        "answers": [
          "Could you replace the coffee with tea?",
          "Could you please replace the coffee with tea?",
          "Could you replace my coffee with tea?"
        ]
      }
    }
  },
  {
    "id": "en-55-recap",
    "lang": "en",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "向缺席的朋友转述安排",
    "goal": "整合多次更改，向第三人转述最终约定。",
    "phrases": [
      [
        "finally",
        "最终"
      ],
      [
        "decide",
        "决定"
      ]
    ],
    "example": "We decided to meet at noon. — 我们决定中午见。",
    "tip": "decided to 接动词原形，说明已经作出的决定。换成决定坐公交车再说。",
    "practice": {
      "listen": {
        "source": "We first chose the park. Then it started raining, so we decided to meet at the station.",
        "prompt": "最后在哪儿见？",
        "options": [
          "公园",
          "家里",
          "车站"
        ],
        "answer": "车站"
      },
      "speak": {
        "prompt": "告诉没来开会的朋友，你们决定明天在图书馆见。",
        "model": "We decided to meet at the library tomorrow.",
        "criteria": "转述已定安排，时间和地点都清楚。"
      },
      "read": {
        "source": "Jo: How about ten? Lee: Too early. Jo: Eleven then? Lee: Yes, see you then.",
        "prompt": "双方最后同意几点？",
        "options": [
          "十一点",
          "还没定",
          "十点"
        ],
        "answer": "十一点"
      },
      "write": {
        "prompt": "告诉朋友你们决定坐公交车去。用 we 和 decided，交通方式用 by。",
        "answers": [
          "We decided to go by bus.",
          "We decided to travel by bus."
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "We didn't cancel the trip. We moved it from Saturday to Monday because of the weather.",
        "prompt": "旅行最终怎样安排？",
        "options": [
          "取消",
          "仍周六",
          "改周一"
        ],
        "answer": "改周一"
      },
      "speak": {
        "prompt": "告诉同伴活动没有取消，只是改到室内。",
        "model": "We didn't cancel the event. We moved it indoors.",
        "criteria": "明确仍举办，改到室内。"
      },
      "read": {
        "source": "Final plan: Ana brings lunch. Ben buys tickets. Kim sends the map. Ignore yesterday's list.",
        "prompt": "谁负责地图？",
        "options": [
          "Ben",
          "Kim",
          "Ana"
        ],
        "answer": "Kim"
      },
      "write": {
        "prompt": "告诉朋友你们决定步行去。用 we 和 decided，交通方式用 on。",
        "answers": [
          "We decided to go on foot.",
          "We decided to travel on foot."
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "あ": {
        "word": "あさ",
        "gloss": "早晨",
        "compare": "い"
      },
      "い": {
        "word": "いぬ",
        "gloss": "狗",
        "compare": "え"
      },
      "う": {
        "word": "うみ",
        "gloss": "海",
        "compare": "お"
      },
      "え": {
        "word": "えき",
        "gloss": "车站",
        "compare": "い"
      },
      "お": {
        "word": "おと",
        "gloss": "声音",
        "compare": "う"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "か": {
        "word": "かさ",
        "gloss": "伞",
        "compare": "が"
      },
      "き": {
        "word": "きた",
        "gloss": "北",
        "compare": "ぎ"
      },
      "く": {
        "word": "くも",
        "gloss": "云",
        "compare": "ぐ"
      },
      "け": {
        "word": "けさ",
        "gloss": "今早",
        "compare": "げ"
      },
      "こ": {
        "word": "こえ",
        "gloss": "声音",
        "compare": "ご"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "さ": {
        "word": "さかな",
        "gloss": "鱼",
        "compare": "ざ"
      },
      "し": {
        "word": "しお",
        "gloss": "盐",
        "compare": "じ"
      },
      "す": {
        "word": "すし",
        "gloss": "寿司",
        "compare": "ず"
      },
      "せ": {
        "word": "せかい",
        "gloss": "世界",
        "compare": "ぜ"
      },
      "そ": {
        "word": "そら",
        "gloss": "天空",
        "compare": "ぞ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "た": {
        "word": "たこ",
        "gloss": "章鱼",
        "compare": "だ"
      },
      "ち": {
        "word": "ちず",
        "gloss": "地图",
        "compare": "ぢ"
      },
      "つ": {
        "word": "つき",
        "gloss": "月亮",
        "compare": "づ"
      },
      "て": {
        "word": "てがみ",
        "gloss": "信",
        "compare": "で"
      },
      "と": {
        "word": "とり",
        "gloss": "鸟",
        "compare": "ど"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "な": {
        "word": "なつ",
        "gloss": "夏天",
        "compare": "ま"
      },
      "に": {
        "word": "にく",
        "gloss": "肉",
        "compare": "み"
      },
      "ぬ": {
        "word": "ぬの",
        "gloss": "布",
        "compare": "む"
      },
      "ね": {
        "word": "ねこ",
        "gloss": "猫",
        "compare": "め"
      },
      "の": {
        "word": "のり",
        "gloss": "海苔",
        "compare": "も"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "は": {
        "word": "はな",
        "gloss": "花",
        "compare": "ば"
      },
      "ひ": {
        "word": "ひる",
        "gloss": "中午",
        "compare": "び"
      },
      "ふ": {
        "word": "ふね",
        "gloss": "船",
        "compare": "ぶ"
      },
      "へ": {
        "word": "へや",
        "gloss": "房间",
        "compare": "べ"
      },
      "ほ": {
        "word": "ほし",
        "gloss": "星星",
        "compare": "ぼ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ま": {
        "word": "まど",
        "gloss": "窗户",
        "compare": "な"
      },
      "み": {
        "word": "みず",
        "gloss": "水",
        "compare": "に"
      },
      "む": {
        "word": "むし",
        "gloss": "虫子",
        "compare": "ぬ"
      },
      "め": {
        "word": "めがね",
        "gloss": "眼镜",
        "compare": "ね"
      },
      "も": {
        "word": "もも",
        "gloss": "桃子",
        "compare": "の"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "や": {
        "word": "やま",
        "gloss": "山",
        "compare": "あ"
      },
      "ゆ": {
        "word": "ゆき",
        "gloss": "雪",
        "compare": "う"
      },
      "よ": {
        "word": "よる",
        "gloss": "夜晚",
        "compare": "お"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ら": {
        "word": "らく",
        "gloss": "轻松",
        "compare": "だ"
      },
      "り": {
        "word": "りんご",
        "gloss": "苹果",
        "compare": "に"
      },
      "る": {
        "word": "くるま",
        "gloss": "汽车",
        "compare": "ぬ"
      },
      "れ": {
        "word": "れきし",
        "gloss": "历史",
        "compare": "で"
      },
      "ろ": {
        "word": "ろく",
        "gloss": "六",
        "compare": "ど"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "わ": {
        "word": "わに",
        "gloss": "鳄鱼",
        "compare": "あ"
      },
      "を": {
        "word": "みずをのむ",
        "gloss": "喝水",
        "compare": "わ"
      },
      "ん": {
        "word": "ほん",
        "gloss": "书",
        "compare": "な"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ア": {
        "word": "アサ",
        "gloss": "早晨",
        "compare": "イ"
      },
      "イ": {
        "word": "イヌ",
        "gloss": "狗",
        "compare": "エ"
      },
      "ウ": {
        "word": "ウミ",
        "gloss": "海",
        "compare": "オ"
      },
      "エ": {
        "word": "エキ",
        "gloss": "车站",
        "compare": "イ"
      },
      "オ": {
        "word": "オト",
        "gloss": "声音",
        "compare": "ウ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "カ": {
        "word": "カサ",
        "gloss": "伞",
        "compare": "ガ"
      },
      "キ": {
        "word": "キタ",
        "gloss": "北",
        "compare": "ギ"
      },
      "ク": {
        "word": "クモ",
        "gloss": "云",
        "compare": "グ"
      },
      "ケ": {
        "word": "ケサ",
        "gloss": "今早",
        "compare": "ゲ"
      },
      "コ": {
        "word": "コエ",
        "gloss": "声音",
        "compare": "ゴ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "サ": {
        "word": "サカナ",
        "gloss": "鱼",
        "compare": "ザ"
      },
      "シ": {
        "word": "シオ",
        "gloss": "盐",
        "compare": "ジ"
      },
      "ス": {
        "word": "スシ",
        "gloss": "寿司",
        "compare": "ズ"
      },
      "セ": {
        "word": "セカイ",
        "gloss": "世界",
        "compare": "ゼ"
      },
      "ソ": {
        "word": "ソラ",
        "gloss": "天空",
        "compare": "ゾ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "タ": {
        "word": "タコ",
        "gloss": "章鱼",
        "compare": "ダ"
      },
      "チ": {
        "word": "チズ",
        "gloss": "地图",
        "compare": "ヂ"
      },
      "ツ": {
        "word": "ツキ",
        "gloss": "月亮",
        "compare": "ヅ"
      },
      "テ": {
        "word": "テガミ",
        "gloss": "信",
        "compare": "デ"
      },
      "ト": {
        "word": "トリ",
        "gloss": "鸟",
        "compare": "ド"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ナ": {
        "word": "ナツ",
        "gloss": "夏天",
        "compare": "マ"
      },
      "ニ": {
        "word": "ニク",
        "gloss": "肉",
        "compare": "ミ"
      },
      "ヌ": {
        "word": "ヌノ",
        "gloss": "布",
        "compare": "ム"
      },
      "ネ": {
        "word": "ネコ",
        "gloss": "猫",
        "compare": "メ"
      },
      "ノ": {
        "word": "ノリ",
        "gloss": "海苔",
        "compare": "モ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ハ": {
        "word": "ハナ",
        "gloss": "花",
        "compare": "バ"
      },
      "ヒ": {
        "word": "ヒル",
        "gloss": "中午",
        "compare": "ビ"
      },
      "フ": {
        "word": "フネ",
        "gloss": "船",
        "compare": "ブ"
      },
      "ヘ": {
        "word": "ヘヤ",
        "gloss": "房间",
        "compare": "ベ"
      },
      "ホ": {
        "word": "ホシ",
        "gloss": "星星",
        "compare": "ボ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "マ": {
        "word": "マド",
        "gloss": "窗户",
        "compare": "ナ"
      },
      "ミ": {
        "word": "ミズ",
        "gloss": "水",
        "compare": "ニ"
      },
      "ム": {
        "word": "ムシ",
        "gloss": "虫子",
        "compare": "ヌ"
      },
      "メ": {
        "word": "メガネ",
        "gloss": "眼镜",
        "compare": "ネ"
      },
      "モ": {
        "word": "モモ",
        "gloss": "桃子",
        "compare": "ノ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ヤ": {
        "word": "ヤマ",
        "gloss": "山",
        "compare": "ア"
      },
      "ユ": {
        "word": "ユキ",
        "gloss": "雪",
        "compare": "ウ"
      },
      "ヨ": {
        "word": "ヨル",
        "gloss": "夜晚",
        "compare": "オ"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。",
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
    },
    "sounds": {
      "ラ": {
        "word": "ラク",
        "gloss": "轻松",
        "compare": "ダ"
      },
      "リ": {
        "word": "リンゴ",
        "gloss": "苹果",
        "compare": "ニ"
      },
      "ル": {
        "word": "クルマ",
        "gloss": "汽车",
        "compare": "ヌ"
      },
      "レ": {
        "word": "レキシ",
        "gloss": "历史",
        "compare": "デ"
      },
      "ロ": {
        "word": "ロク",
        "gloss": "六",
        "compare": "ド"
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
    "tip": "用日语输入法输入转写后确认假名。を／ヲ 输入 wo，ん／ン 输入 nn。 例词按本组字形标音，用于听辨。 を／ヲ 通常读作 o，与 お／オ 同音。",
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
    },
    "sounds": {
      "ワ": {
        "word": "ワニ",
        "gloss": "鳄鱼",
        "compare": "ア"
      },
      "ヲ": {
        "word": "ミズヲノム",
        "gloss": "喝水",
        "compare": "ワ"
      },
      "ン": {
        "word": "ホン",
        "gloss": "书",
        "compare": "ナ"
      }
    }
  },
  {
    "id": "ja-11-hira-01",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名浊音 · が ぎ ぐ げ ご",
    "goal": "听辨浊音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "が",
        "平假名 · ga"
      ],
      [
        "ぎ",
        "平假名 · gi"
      ],
      [
        "ぐ",
        "平假名 · gu"
      ],
      [
        "げ",
        "平假名 · ge"
      ],
      [
        "ご",
        "平假名 · go"
      ]
    ],
    "sounds": {
      "が": {
        "word": "がっこう",
        "gloss": "学校",
        "compare": "か"
      },
      "ぎ": {
        "word": "かぎ",
        "gloss": "钥匙",
        "compare": "き"
      },
      "ぐ": {
        "word": "ぐみ",
        "gloss": "软糖",
        "compare": "く"
      },
      "げ": {
        "word": "げんき",
        "gloss": "精神好",
        "compare": "け"
      },
      "ご": {
        "word": "ごはん",
        "gloss": "饭",
        "compare": "こ"
      }
    },
    "example": "が ga · ぎ gi · ぐ gu · げ ge · ご go",
    "exampleAudio": "が、ぎ、ぐ、げ、ご",
    "tip": "先听清音，再比较右上角符号带来的变化。对照时留意声带振动。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "が",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぎ",
          "ぐ",
          "げ",
          "ご",
          "が"
        ],
        "answer": "が"
      },
      "speak": {
        "prompt": "依次读出 が、ぐ",
        "model": "が、ぐ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ぎ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gi",
          "gu",
          "ge",
          "go",
          "ga"
        ],
        "answer": "gi"
      },
      "write": {
        "prompt": "用平假名输入 ga 对应的字形。",
        "answers": [
          "が"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ぎ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "げ",
          "ご",
          "が",
          "ぎ",
          "ぐ"
        ],
        "answer": "ぎ"
      },
      "speak": {
        "prompt": "依次读出 ぎ、ぐ",
        "model": "ぎ、ぐ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "が",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gu",
          "ge",
          "go",
          "ga",
          "gi"
        ],
        "answer": "ga"
      },
      "write": {
        "prompt": "用平假名输入 gu 对应的字形。",
        "answers": [
          "ぐ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-02",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名浊音 · ざ じ ず ぜ ぞ",
    "goal": "听辨浊音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ざ",
        "平假名 · za"
      ],
      [
        "じ",
        "平假名 · ji"
      ],
      [
        "ず",
        "平假名 · zu"
      ],
      [
        "ぜ",
        "平假名 · ze"
      ],
      [
        "ぞ",
        "平假名 · zo"
      ]
    ],
    "sounds": {
      "ざ": {
        "word": "ざっし",
        "gloss": "杂志",
        "compare": "さ"
      },
      "じ": {
        "word": "じかん",
        "gloss": "时间",
        "compare": "し"
      },
      "ず": {
        "word": "みず",
        "gloss": "水",
        "compare": "す"
      },
      "ぜ": {
        "word": "かぜ",
        "gloss": "风",
        "compare": "せ"
      },
      "ぞ": {
        "word": "ぞう",
        "gloss": "大象",
        "compare": "そ"
      }
    },
    "example": "ざ za · じ ji · ず zu · ぜ ze · ぞ zo",
    "exampleAudio": "ざ、じ、ず、ぜ、ぞ",
    "tip": "先听清音，再比较右上角符号带来的变化。对照时留意声带振动。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "じ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ず",
          "ぜ",
          "ぞ",
          "ざ",
          "じ"
        ],
        "answer": "じ"
      },
      "speak": {
        "prompt": "依次读出 じ、ぜ",
        "model": "じ、ぜ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ず",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ji",
          "zu",
          "ze",
          "zo",
          "za"
        ],
        "answer": "zu"
      },
      "write": {
        "prompt": "用平假名输入 ji 对应的字形。",
        "answers": [
          "じ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ず",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぞ",
          "ざ",
          "じ",
          "ず",
          "ぜ"
        ],
        "answer": "ず"
      },
      "speak": {
        "prompt": "依次读出 ず、ぜ",
        "model": "ず、ぜ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "じ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "zu",
          "ze",
          "zo",
          "za",
          "ji"
        ],
        "answer": "ji"
      },
      "write": {
        "prompt": "用平假名输入 ze 对应的字形。",
        "answers": [
          "ぜ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-03",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名浊音 · だ ぢ づ で ど",
    "goal": "听辨浊音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "だ",
        "平假名 · da"
      ],
      [
        "ぢ",
        "平假名 · di"
      ],
      [
        "づ",
        "平假名 · du"
      ],
      [
        "で",
        "平假名 · de"
      ],
      [
        "ど",
        "平假名 · do"
      ]
    ],
    "sounds": {
      "だ": {
        "word": "だれ",
        "gloss": "谁",
        "compare": "た"
      },
      "ぢ": {
        "word": "はなぢ",
        "gloss": "鼻血",
        "compare": "ち"
      },
      "づ": {
        "word": "つづく",
        "gloss": "继续",
        "compare": "つ"
      },
      "で": {
        "word": "でんわ",
        "gloss": "电话",
        "compare": "て"
      },
      "ど": {
        "word": "まど",
        "gloss": "窗户",
        "compare": "と"
      }
    },
    "example": "だ da · ぢ di · づ du · で de · ど do",
    "exampleAudio": "だ、ぢ、づ、で、ど",
    "tip": "先听清音，再比较右上角符号带来的变化。ぢ、づ与じ、ず通常同音。输入ぢ用 di，づ用 du。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "づ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "で",
          "ど",
          "だ",
          "ぢ",
          "づ"
        ],
        "answer": "づ"
      },
      "speak": {
        "prompt": "依次读出 づ、ど",
        "model": "づ、ど",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "で",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "di",
          "du",
          "de",
          "do",
          "da"
        ],
        "answer": "de"
      },
      "write": {
        "prompt": "用平假名输入 du 对应的字形。",
        "answers": [
          "づ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "で",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "だ",
          "ぢ",
          "づ",
          "で",
          "ど"
        ],
        "answer": "で"
      },
      "speak": {
        "prompt": "依次读出 で、ど",
        "model": "で、ど",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "づ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "du",
          "de",
          "do",
          "da",
          "di"
        ],
        "answer": "du"
      },
      "write": {
        "prompt": "用平假名输入 do 对应的字形。",
        "answers": [
          "ど"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-04",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名浊音 · ば び ぶ べ ぼ",
    "goal": "听辨浊音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ば",
        "平假名 · ba"
      ],
      [
        "び",
        "平假名 · bi"
      ],
      [
        "ぶ",
        "平假名 · bu"
      ],
      [
        "べ",
        "平假名 · be"
      ],
      [
        "ぼ",
        "平假名 · bo"
      ]
    ],
    "sounds": {
      "ば": {
        "word": "ばしょ",
        "gloss": "地点",
        "compare": "は"
      },
      "び": {
        "word": "えび",
        "gloss": "虾",
        "compare": "ひ"
      },
      "ぶ": {
        "word": "ぶた",
        "gloss": "猪",
        "compare": "ふ"
      },
      "べ": {
        "word": "かべ",
        "gloss": "墙壁",
        "compare": "へ"
      },
      "ぼ": {
        "word": "ぼく",
        "gloss": "我",
        "compare": "ほ"
      }
    },
    "example": "ば ba · び bi · ぶ bu · べ be · ぼ bo",
    "exampleAudio": "ば、び、ぶ、べ、ぼ",
    "tip": "先听清音，再比较右上角符号带来的变化。对照时留意声带振动。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "べ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぼ",
          "ば",
          "び",
          "ぶ",
          "べ"
        ],
        "answer": "べ"
      },
      "speak": {
        "prompt": "依次读出 べ、ば",
        "model": "べ、ば",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ぼ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "bi",
          "bu",
          "be",
          "bo",
          "ba"
        ],
        "answer": "bo"
      },
      "write": {
        "prompt": "用平假名输入 be 对应的字形。",
        "answers": [
          "べ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ぼ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "び",
          "ぶ",
          "べ",
          "ぼ",
          "ば"
        ],
        "answer": "ぼ"
      },
      "speak": {
        "prompt": "依次读出 ぼ、ば",
        "model": "ぼ、ば",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "べ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "bu",
          "be",
          "bo",
          "ba",
          "bi"
        ],
        "answer": "be"
      },
      "write": {
        "prompt": "用平假名输入 ba 对应的字形。",
        "answers": [
          "ば"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-05",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名半浊音 · ぱ ぴ ぷ ぺ ぽ",
    "goal": "听辨半浊音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ぱ",
        "平假名 · pa"
      ],
      [
        "ぴ",
        "平假名 · pi"
      ],
      [
        "ぷ",
        "平假名 · pu"
      ],
      [
        "ぺ",
        "平假名 · pe"
      ],
      [
        "ぽ",
        "平假名 · po"
      ]
    ],
    "sounds": {
      "ぱ": {
        "word": "ぱん",
        "gloss": "面包",
        "compare": "ば"
      },
      "ぴ": {
        "word": "えんぴつ",
        "gloss": "铅笔",
        "compare": "び"
      },
      "ぷ": {
        "word": "ぷりん",
        "gloss": "布丁",
        "compare": "ぶ"
      },
      "ぺ": {
        "word": "ぺん",
        "gloss": "笔",
        "compare": "べ"
      },
      "ぽ": {
        "word": "さんぽ",
        "gloss": "散步",
        "compare": "ぼ"
      }
    },
    "example": "ぱ pa · ぴ pi · ぷ pu · ぺ pe · ぽ po",
    "exampleAudio": "ぱ、ぴ、ぷ、ぺ、ぽ",
    "tip": "先听清音，再比较右上角符号带来的变化。半浊音带小圆圈，分别和同一行的浊音比较。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ぽ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぱ",
          "ぴ",
          "ぷ",
          "ぺ",
          "ぽ"
        ],
        "answer": "ぽ"
      },
      "speak": {
        "prompt": "依次读出 ぽ、ぴ",
        "model": "ぽ、ぴ",
        "criteria": "核对读音、顺序和拍数，留意半浊音。"
      },
      "read": {
        "source": "ぱ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pi",
          "pu",
          "pe",
          "po",
          "pa"
        ],
        "answer": "pa"
      },
      "write": {
        "prompt": "用平假名输入 po 对应的字形。",
        "answers": [
          "ぽ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ぱ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぷ",
          "ぺ",
          "ぽ",
          "ぱ",
          "ぴ"
        ],
        "answer": "ぱ"
      },
      "speak": {
        "prompt": "依次读出 ぱ、ぴ",
        "model": "ぱ、ぴ",
        "criteria": "核对读音、顺序和拍数，留意半浊音。"
      },
      "read": {
        "source": "ぽ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pu",
          "pe",
          "po",
          "pa",
          "pi"
        ],
        "answer": "po"
      },
      "write": {
        "prompt": "用平假名输入 pi 对应的字形。",
        "answers": [
          "ぴ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-06",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · きゃ きゅ きょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "きゃ",
        "平假名 · kya"
      ],
      [
        "きゅ",
        "平假名 · kyu"
      ],
      [
        "きょ",
        "平假名 · kyo"
      ]
    ],
    "sounds": {
      "きゃ": {
        "word": "きゃく",
        "gloss": "客人",
        "compare": "きや"
      },
      "きゅ": {
        "word": "きゅう",
        "gloss": "九",
        "compare": "きゆ"
      },
      "きょ": {
        "word": "きょねん",
        "gloss": "去年",
        "compare": "きよ"
      }
    },
    "example": "きゃ kya · きゅ kyu · きょ kyo",
    "exampleAudio": "きゃ、きゅ、きょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "きょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "きゃ",
          "きゅ",
          "きょ"
        ],
        "answer": "きょ"
      },
      "speak": {
        "prompt": "依次读出 きょ、きゅ",
        "model": "きょ、きゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "きゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "kyu",
          "kyo",
          "kya"
        ],
        "answer": "kya"
      },
      "write": {
        "prompt": "用平假名输入 kyo 对应的字形。",
        "answers": [
          "きょ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "きゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "きょ",
          "きゃ",
          "きゅ"
        ],
        "answer": "きゃ"
      },
      "speak": {
        "prompt": "依次读出 きゃ、きゅ",
        "model": "きゃ、きゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "きょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "kyo",
          "kya",
          "kyu"
        ],
        "answer": "kyo"
      },
      "write": {
        "prompt": "用平假名输入 kyu 对应的字形。",
        "answers": [
          "きゅ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-07",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · ぎゃ ぎゅ ぎょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ぎゃ",
        "平假名 · gya"
      ],
      [
        "ぎゅ",
        "平假名 · gyu"
      ],
      [
        "ぎょ",
        "平假名 · gyo"
      ]
    ],
    "sounds": {
      "ぎゃ": {
        "word": "ぎゃく",
        "gloss": "相反",
        "compare": "きゃ"
      },
      "ぎゅ": {
        "word": "ぎゅうにく",
        "gloss": "牛肉",
        "compare": "きゅ"
      },
      "ぎょ": {
        "word": "きんぎょ",
        "gloss": "金鱼",
        "compare": "きょ"
      }
    },
    "example": "ぎゃ gya · ぎゅ gyu · ぎょ gyo",
    "exampleAudio": "ぎゃ、ぎゅ、ぎょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ぎゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぎゅ",
          "ぎょ",
          "ぎゃ"
        ],
        "answer": "ぎゃ"
      },
      "speak": {
        "prompt": "依次读出 ぎゃ、ぎょ",
        "model": "ぎゃ、ぎょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ぎゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gyu",
          "gyo",
          "gya"
        ],
        "answer": "gyu"
      },
      "write": {
        "prompt": "用平假名输入 gya 对应的字形。",
        "answers": [
          "ぎゃ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ぎゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぎゃ",
          "ぎゅ",
          "ぎょ"
        ],
        "answer": "ぎゅ"
      },
      "speak": {
        "prompt": "依次读出 ぎゅ、ぎょ",
        "model": "ぎゅ、ぎょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ぎゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gyo",
          "gya",
          "gyu"
        ],
        "answer": "gya"
      },
      "write": {
        "prompt": "用平假名输入 gyo 对应的字形。",
        "answers": [
          "ぎょ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-08",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · しゃ しゅ しょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "しゃ",
        "平假名 · sha"
      ],
      [
        "しゅ",
        "平假名 · shu"
      ],
      [
        "しょ",
        "平假名 · sho"
      ]
    ],
    "sounds": {
      "しゃ": {
        "word": "しゃしん",
        "gloss": "照片",
        "compare": "しや"
      },
      "しゅ": {
        "word": "しゅみ",
        "gloss": "爱好",
        "compare": "しゆ"
      },
      "しょ": {
        "word": "としょかん",
        "gloss": "图书馆",
        "compare": "しよ"
      }
    },
    "example": "しゃ sha · しゅ shu · しょ sho",
    "exampleAudio": "しゃ、しゅ、しょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "しゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "しょ",
          "しゃ",
          "しゅ"
        ],
        "answer": "しゅ"
      },
      "speak": {
        "prompt": "依次读出 しゅ、しゃ",
        "model": "しゅ、しゃ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "しょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "shu",
          "sho",
          "sha"
        ],
        "answer": "sho"
      },
      "write": {
        "prompt": "用平假名输入 shu 对应的字形。",
        "answers": [
          "しゅ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "しょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "しゅ",
          "しょ",
          "しゃ"
        ],
        "answer": "しょ"
      },
      "speak": {
        "prompt": "依次读出 しょ、しゃ",
        "model": "しょ、しゃ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "しゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "sho",
          "sha",
          "shu"
        ],
        "answer": "shu"
      },
      "write": {
        "prompt": "用平假名输入 sha 对应的字形。",
        "answers": [
          "しゃ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-09",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · じゃ じゅ じょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "じゃ",
        "平假名 · ja"
      ],
      [
        "じゅ",
        "平假名 · ju"
      ],
      [
        "じょ",
        "平假名 · jo"
      ]
    ],
    "sounds": {
      "じゃ": {
        "word": "じゃま",
        "gloss": "妨碍",
        "compare": "しゃ"
      },
      "じゅ": {
        "word": "じゅぎょう",
        "gloss": "课",
        "compare": "しゅ"
      },
      "じょ": {
        "word": "じょせい",
        "gloss": "女性",
        "compare": "しょ"
      }
    },
    "example": "じゃ ja · じゅ ju · じょ jo",
    "exampleAudio": "じゃ、じゅ、じょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "じょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "じゃ",
          "じゅ",
          "じょ"
        ],
        "answer": "じょ"
      },
      "speak": {
        "prompt": "依次读出 じょ、じゅ",
        "model": "じょ、じゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "じゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ju",
          "jo",
          "ja"
        ],
        "answer": "ja"
      },
      "write": {
        "prompt": "用平假名输入 jo 对应的字形。",
        "answers": [
          "じょ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "じゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "じょ",
          "じゃ",
          "じゅ"
        ],
        "answer": "じゃ"
      },
      "speak": {
        "prompt": "依次读出 じゃ、じゅ",
        "model": "じゃ、じゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "じょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "jo",
          "ja",
          "ju"
        ],
        "answer": "jo"
      },
      "write": {
        "prompt": "用平假名输入 ju 对应的字形。",
        "answers": [
          "じゅ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-10",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · ちゃ ちゅ ちょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ちゃ",
        "平假名 · cha"
      ],
      [
        "ちゅ",
        "平假名 · chu"
      ],
      [
        "ちょ",
        "平假名 · cho"
      ]
    ],
    "sounds": {
      "ちゃ": {
        "word": "おちゃ",
        "gloss": "茶",
        "compare": "ちや"
      },
      "ちゅ": {
        "word": "ちゅうい",
        "gloss": "注意",
        "compare": "ちゆ"
      },
      "ちょ": {
        "word": "ちょき",
        "gloss": "剪刀手",
        "compare": "ちよ"
      }
    },
    "example": "ちゃ cha · ちゅ chu · ちょ cho",
    "exampleAudio": "ちゃ、ちゅ、ちょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ちゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ちゅ",
          "ちょ",
          "ちゃ"
        ],
        "answer": "ちゃ"
      },
      "speak": {
        "prompt": "依次读出 ちゃ、ちょ",
        "model": "ちゃ、ちょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ちゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "chu",
          "cho",
          "cha"
        ],
        "answer": "chu"
      },
      "write": {
        "prompt": "用平假名输入 cha 对应的字形。",
        "answers": [
          "ちゃ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ちゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ちゃ",
          "ちゅ",
          "ちょ"
        ],
        "answer": "ちゅ"
      },
      "speak": {
        "prompt": "依次读出 ちゅ、ちょ",
        "model": "ちゅ、ちょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ちゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "cho",
          "cha",
          "chu"
        ],
        "answer": "cha"
      },
      "write": {
        "prompt": "用平假名输入 cho 对应的字形。",
        "answers": [
          "ちょ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-11",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · にゃ にゅ にょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "にゃ",
        "平假名 · nya"
      ],
      [
        "にゅ",
        "平假名 · nyu"
      ],
      [
        "にょ",
        "平假名 · nyo"
      ]
    ],
    "sounds": {
      "にゃ": {
        "word": "にゃん",
        "gloss": "喵",
        "compare": "にや"
      },
      "にゅ": {
        "word": "にゅうがく",
        "gloss": "入学",
        "compare": "にゆ"
      },
      "にょ": {
        "word": "にょきにょき",
        "gloss": "接连冒出",
        "compare": "によ"
      }
    },
    "example": "にゃ nya · にゅ nyu · にょ nyo",
    "exampleAudio": "にゃ、にゅ、にょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "にゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "にょ",
          "にゃ",
          "にゅ"
        ],
        "answer": "にゅ"
      },
      "speak": {
        "prompt": "依次读出 にゅ、にゃ",
        "model": "にゅ、にゃ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "にょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "nyu",
          "nyo",
          "nya"
        ],
        "answer": "nyo"
      },
      "write": {
        "prompt": "用平假名输入 nyu 对应的字形。",
        "answers": [
          "にゅ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "にょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "にゅ",
          "にょ",
          "にゃ"
        ],
        "answer": "にょ"
      },
      "speak": {
        "prompt": "依次读出 にょ、にゃ",
        "model": "にょ、にゃ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "にゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "nyo",
          "nya",
          "nyu"
        ],
        "answer": "nyu"
      },
      "write": {
        "prompt": "用平假名输入 nya 对应的字形。",
        "answers": [
          "にゃ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-12",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · ひゃ ひゅ ひょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ひゃ",
        "平假名 · hya"
      ],
      [
        "ひゅ",
        "平假名 · hyu"
      ],
      [
        "ひょ",
        "平假名 · hyo"
      ]
    ],
    "sounds": {
      "ひゃ": {
        "word": "ひゃく",
        "gloss": "一百",
        "compare": "ひや"
      },
      "ひゅ": {
        "word": "ひゅうひゅう",
        "gloss": "风呼呼吹",
        "compare": "ひゆ"
      },
      "ひょ": {
        "word": "ひょう",
        "gloss": "豹",
        "compare": "ひよ"
      }
    },
    "example": "ひゃ hya · ひゅ hyu · ひょ hyo",
    "exampleAudio": "ひゃ、ひゅ、ひょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ひょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ひゃ",
          "ひゅ",
          "ひょ"
        ],
        "answer": "ひょ"
      },
      "speak": {
        "prompt": "依次读出 ひょ、ひゅ",
        "model": "ひょ、ひゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ひゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "hyu",
          "hyo",
          "hya"
        ],
        "answer": "hya"
      },
      "write": {
        "prompt": "用平假名输入 hyo 对应的字形。",
        "answers": [
          "ひょ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ひゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ひょ",
          "ひゃ",
          "ひゅ"
        ],
        "answer": "ひゃ"
      },
      "speak": {
        "prompt": "依次读出 ひゃ、ひゅ",
        "model": "ひゃ、ひゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ひょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "hyo",
          "hya",
          "hyu"
        ],
        "answer": "hyo"
      },
      "write": {
        "prompt": "用平假名输入 hyu 对应的字形。",
        "answers": [
          "ひゅ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-13",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · びゃ びゅ びょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "びゃ",
        "平假名 · bya"
      ],
      [
        "びゅ",
        "平假名 · byu"
      ],
      [
        "びょ",
        "平假名 · byo"
      ]
    ],
    "sounds": {
      "びゃ": {
        "word": "さんびゃく",
        "gloss": "三百",
        "compare": "ひゃ"
      },
      "びゅ": {
        "word": "びゅうびゅう",
        "gloss": "大风呼啸",
        "compare": "ひゅ"
      },
      "びょ": {
        "word": "びょういん",
        "gloss": "医院",
        "compare": "ひょ"
      }
    },
    "example": "びゃ bya · びゅ byu · びょ byo",
    "exampleAudio": "びゃ、びゅ、びょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "びゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "びゅ",
          "びょ",
          "びゃ"
        ],
        "answer": "びゃ"
      },
      "speak": {
        "prompt": "依次读出 びゃ、びょ",
        "model": "びゃ、びょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "びゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "byu",
          "byo",
          "bya"
        ],
        "answer": "byu"
      },
      "write": {
        "prompt": "用平假名输入 bya 对应的字形。",
        "answers": [
          "びゃ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "びゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "びゃ",
          "びゅ",
          "びょ"
        ],
        "answer": "びゅ"
      },
      "speak": {
        "prompt": "依次读出 びゅ、びょ",
        "model": "びゅ、びょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "びゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "byo",
          "bya",
          "byu"
        ],
        "answer": "bya"
      },
      "write": {
        "prompt": "用平假名输入 byo 对应的字形。",
        "answers": [
          "びょ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-14",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · ぴゃ ぴゅ ぴょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "ぴゃ",
        "平假名 · pya"
      ],
      [
        "ぴゅ",
        "平假名 · pyu"
      ],
      [
        "ぴょ",
        "平假名 · pyo"
      ]
    ],
    "sounds": {
      "ぴゃ": {
        "word": "ろっぴゃく",
        "gloss": "六百",
        "compare": "びゃ"
      },
      "ぴゅ": {
        "word": "ぴゅう",
        "gloss": "窜过的声音",
        "compare": "びゅ"
      },
      "ぴょ": {
        "word": "ぴょん",
        "gloss": "轻快一跳",
        "compare": "びょ"
      }
    },
    "example": "ぴゃ pya · ぴゅ pyu · ぴょ pyo",
    "exampleAudio": "ぴゃ、ぴゅ、ぴょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ぴゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぴょ",
          "ぴゃ",
          "ぴゅ"
        ],
        "answer": "ぴゅ"
      },
      "speak": {
        "prompt": "依次读出 ぴゅ、ぴゃ",
        "model": "ぴゅ、ぴゃ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ぴょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pyu",
          "pyo",
          "pya"
        ],
        "answer": "pyo"
      },
      "write": {
        "prompt": "用平假名输入 pyu 对应的字形。",
        "answers": [
          "ぴゅ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ぴょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "ぴゅ",
          "ぴょ",
          "ぴゃ"
        ],
        "answer": "ぴょ"
      },
      "speak": {
        "prompt": "依次读出 ぴょ、ぴゃ",
        "model": "ぴょ、ぴゃ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ぴゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pyo",
          "pya",
          "pyu"
        ],
        "answer": "pyu"
      },
      "write": {
        "prompt": "用平假名输入 pya 对应的字形。",
        "answers": [
          "ぴゃ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-15",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · みゃ みゅ みょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "みゃ",
        "平假名 · mya"
      ],
      [
        "みゅ",
        "平假名 · myu"
      ],
      [
        "みょ",
        "平假名 · myo"
      ]
    ],
    "sounds": {
      "みゃ": {
        "word": "みゃく",
        "gloss": "脉搏",
        "compare": "みや"
      },
      "みゅ": {
        "word": "みゅうじっく",
        "gloss": "音乐",
        "compare": "みゆ"
      },
      "みょ": {
        "word": "みょうじ",
        "gloss": "姓氏",
        "compare": "みよ"
      }
    },
    "example": "みゃ mya · みゅ myu · みょ myo",
    "exampleAudio": "みゃ、みゅ、みょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "みょ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "みゃ",
          "みゅ",
          "みょ"
        ],
        "answer": "みょ"
      },
      "speak": {
        "prompt": "依次读出 みょ、みゅ",
        "model": "みょ、みゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "みゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "myu",
          "myo",
          "mya"
        ],
        "answer": "mya"
      },
      "write": {
        "prompt": "用平假名输入 myo 对应的字形。",
        "answers": [
          "みょ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "みゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "みょ",
          "みゃ",
          "みゅ"
        ],
        "answer": "みゃ"
      },
      "speak": {
        "prompt": "依次读出 みゃ、みゅ",
        "model": "みゃ、みゅ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "みょ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "myo",
          "mya",
          "myu"
        ],
        "answer": "myo"
      },
      "write": {
        "prompt": "用平假名输入 myu 对应的字形。",
        "answers": [
          "みゅ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-16",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名拗音 · りゃ りゅ りょ",
    "goal": "听辨拗音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "りゃ",
        "平假名 · rya"
      ],
      [
        "りゅ",
        "平假名 · ryu"
      ],
      [
        "りょ",
        "平假名 · ryo"
      ]
    ],
    "sounds": {
      "りゃ": {
        "word": "りゃく",
        "gloss": "缩略",
        "compare": "りや"
      },
      "りゅ": {
        "word": "りゅう",
        "gloss": "龙",
        "compare": "りゆ"
      },
      "りょ": {
        "word": "りょこう",
        "gloss": "旅行",
        "compare": "りよ"
      }
    },
    "example": "りゃ rya · りゅ ryu · りょ ryo",
    "exampleAudio": "りゃ、りゅ、りょ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "りゃ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "りゅ",
          "りょ",
          "りゃ"
        ],
        "answer": "りゃ"
      },
      "speak": {
        "prompt": "依次读出 りゃ、りょ",
        "model": "りゃ、りょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "りゅ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ryu",
          "ryo",
          "rya"
        ],
        "answer": "ryu"
      },
      "write": {
        "prompt": "用平假名输入 rya 对应的字形。",
        "answers": [
          "りゃ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "りゅ",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "りゃ",
          "りゅ",
          "りょ"
        ],
        "answer": "りゅ"
      },
      "speak": {
        "prompt": "依次读出 りゅ、りょ",
        "model": "りゅ、りょ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "りゃ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ryo",
          "rya",
          "ryu"
        ],
        "answer": "rya"
      },
      "write": {
        "prompt": "用平假名输入 ryo 对应的字形。",
        "answers": [
          "りょ"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-17",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名促音 · きて きって かった",
    "goal": "听辨促音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "きて",
        "平假名 · kite"
      ],
      [
        "きって",
        "平假名 · kitte"
      ],
      [
        "かった",
        "平假名 · katta"
      ]
    ],
    "sounds": {
      "きて": {
        "word": "きて",
        "gloss": "来",
        "compare": "きって"
      },
      "きって": {
        "word": "きって",
        "gloss": "邮票",
        "compare": "きて"
      },
      "かった": {
        "word": "かった",
        "gloss": "买了",
        "compare": "かた"
      }
    },
    "example": "きて kite · きって kitte · かった katta",
    "exampleAudio": "きて、きって、かった",
    "tip": "小っ／ッ占一拍，停住后再发下一个辅音。输入时重复下一辅音。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "きて",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "かった",
          "きて",
          "きって"
        ],
        "answer": "きて"
      },
      "speak": {
        "prompt": "依次读出 きて、かった",
        "model": "きて、かった",
        "criteria": "核对读音、顺序和拍数，留意促音。"
      },
      "read": {
        "source": "きって",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "kitte",
          "katta",
          "kite"
        ],
        "answer": "kitte"
      },
      "write": {
        "prompt": "用平假名输入 kite 对应的字形。",
        "answers": [
          "きて"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "きって",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "きって",
          "かった",
          "きて"
        ],
        "answer": "きって"
      },
      "speak": {
        "prompt": "依次读出 きって、かった",
        "model": "きって、かった",
        "criteria": "核对读音、顺序和拍数，留意促音。"
      },
      "read": {
        "source": "きて",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "katta",
          "kite",
          "kitte"
        ],
        "answer": "kite"
      },
      "write": {
        "prompt": "用平假名输入 katta 对应的字形。",
        "answers": [
          "かった"
        ]
      }
    }
  },
  {
    "id": "ja-11-hira-18",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "平假名长音 · おばさん おばあさん おじいさん",
    "goal": "听辨长音，按拍朗读并独立输入平假名。",
    "phrases": [
      [
        "おばさん",
        "平假名 · obasan"
      ],
      [
        "おばあさん",
        "平假名 · obaasan"
      ],
      [
        "おじいさん",
        "平假名 · ojiisan"
      ]
    ],
    "sounds": {
      "おばさん": {
        "word": "おばさん",
        "gloss": "阿姨",
        "compare": "おばあさん"
      },
      "おばあさん": {
        "word": "おばあさん",
        "gloss": "奶奶",
        "compare": "おばさん"
      },
      "おじいさん": {
        "word": "おじいさん",
        "gloss": "爷爷",
        "compare": "おじさん"
      }
    },
    "example": "おばさん obasan · おばあさん obaasan · おじいさん ojiisan",
    "exampleAudio": "おばさん、おばあさん、おじいさん",
    "tip": "长音多占一拍。平假名留意元音，片假名用长音符号 ー，键入连字符。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "おばさん",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "おばさん",
          "おばあさん",
          "おじいさん"
        ],
        "answer": "おばさん"
      },
      "speak": {
        "prompt": "依次读出 おばさん、おじいさん",
        "model": "おばさん、おじいさん",
        "criteria": "核对读音、顺序和拍数，留意长音。"
      },
      "read": {
        "source": "おばあさん",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "obaasan",
          "ojiisan",
          "obasan"
        ],
        "answer": "obaasan"
      },
      "write": {
        "prompt": "用平假名输入 obasan 对应的字形。",
        "answers": [
          "おばさん"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "おばあさん",
        "prompt": "听完后选出对应的平假名。",
        "options": [
          "おじいさん",
          "おばさん",
          "おばあさん"
        ],
        "answer": "おばあさん"
      },
      "speak": {
        "prompt": "依次读出 おばあさん、おじいさん",
        "model": "おばあさん、おじいさん",
        "criteria": "核对读音、顺序和拍数，留意长音。"
      },
      "read": {
        "source": "おばさん",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ojiisan",
          "obasan",
          "obaasan"
        ],
        "answer": "obasan"
      },
      "write": {
        "prompt": "用平假名输入 ojiisan 对应的字形。",
        "answers": [
          "おじいさん"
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
    "id": "ja-11-kata-01",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名浊音 · ガ ギ グ ゲ ゴ",
    "goal": "听辨浊音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ガ",
        "片假名 · ga"
      ],
      [
        "ギ",
        "片假名 · gi"
      ],
      [
        "グ",
        "片假名 · gu"
      ],
      [
        "ゲ",
        "片假名 · ge"
      ],
      [
        "ゴ",
        "片假名 · go"
      ]
    ],
    "sounds": {
      "ガ": {
        "word": "ガッコウ",
        "gloss": "学校",
        "compare": "カ"
      },
      "ギ": {
        "word": "カギ",
        "gloss": "钥匙",
        "compare": "キ"
      },
      "グ": {
        "word": "グミ",
        "gloss": "软糖",
        "compare": "ク"
      },
      "ゲ": {
        "word": "ゲンキ",
        "gloss": "精神好",
        "compare": "ケ"
      },
      "ゴ": {
        "word": "ゴハン",
        "gloss": "饭",
        "compare": "コ"
      }
    },
    "example": "ガ ga · ギ gi · グ gu · ゲ ge · ゴ go",
    "exampleAudio": "ガ、ギ、グ、ゲ、ゴ",
    "tip": "先听清音，再比较右上角符号带来的变化。对照时留意声带振动。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ギ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ギ",
          "グ",
          "ゲ",
          "ゴ",
          "ガ"
        ],
        "answer": "ギ"
      },
      "speak": {
        "prompt": "依次读出 ギ、ゲ",
        "model": "ギ、ゲ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "グ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gi",
          "gu",
          "ge",
          "go",
          "ga"
        ],
        "answer": "gu"
      },
      "write": {
        "prompt": "用片假名输入 gi 对应的字形。",
        "answers": [
          "ギ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "グ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ゲ",
          "ゴ",
          "ガ",
          "ギ",
          "グ"
        ],
        "answer": "グ"
      },
      "speak": {
        "prompt": "依次读出 グ、ゲ",
        "model": "グ、ゲ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ギ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gu",
          "ge",
          "go",
          "ga",
          "gi"
        ],
        "answer": "gi"
      },
      "write": {
        "prompt": "用片假名输入 ge 对应的字形。",
        "answers": [
          "ゲ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-02",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名浊音 · ザ ジ ズ ゼ ゾ",
    "goal": "听辨浊音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ザ",
        "片假名 · za"
      ],
      [
        "ジ",
        "片假名 · ji"
      ],
      [
        "ズ",
        "片假名 · zu"
      ],
      [
        "ゼ",
        "片假名 · ze"
      ],
      [
        "ゾ",
        "片假名 · zo"
      ]
    ],
    "sounds": {
      "ザ": {
        "word": "ザッシ",
        "gloss": "杂志",
        "compare": "サ"
      },
      "ジ": {
        "word": "ジカン",
        "gloss": "时间",
        "compare": "シ"
      },
      "ズ": {
        "word": "ミズ",
        "gloss": "水",
        "compare": "ス"
      },
      "ゼ": {
        "word": "カゼ",
        "gloss": "风",
        "compare": "セ"
      },
      "ゾ": {
        "word": "ゾウ",
        "gloss": "大象",
        "compare": "ソ"
      }
    },
    "example": "ザ za · ジ ji · ズ zu · ゼ ze · ゾ zo",
    "exampleAudio": "ザ、ジ、ズ、ゼ、ゾ",
    "tip": "先听清音，再比较右上角符号带来的变化。对照时留意声带振动。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ズ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ズ",
          "ゼ",
          "ゾ",
          "ザ",
          "ジ"
        ],
        "answer": "ズ"
      },
      "speak": {
        "prompt": "依次读出 ズ、ゾ",
        "model": "ズ、ゾ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ゼ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ji",
          "zu",
          "ze",
          "zo",
          "za"
        ],
        "answer": "ze"
      },
      "write": {
        "prompt": "用片假名输入 zu 对应的字形。",
        "answers": [
          "ズ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ゼ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ゾ",
          "ザ",
          "ジ",
          "ズ",
          "ゼ"
        ],
        "answer": "ゼ"
      },
      "speak": {
        "prompt": "依次读出 ゼ、ゾ",
        "model": "ゼ、ゾ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ズ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "zu",
          "ze",
          "zo",
          "za",
          "ji"
        ],
        "answer": "zu"
      },
      "write": {
        "prompt": "用片假名输入 zo 对应的字形。",
        "answers": [
          "ゾ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-03",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名浊音 · ダ ヂ ヅ デ ド",
    "goal": "听辨浊音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ダ",
        "片假名 · da"
      ],
      [
        "ヂ",
        "片假名 · di"
      ],
      [
        "ヅ",
        "片假名 · du"
      ],
      [
        "デ",
        "片假名 · de"
      ],
      [
        "ド",
        "片假名 · do"
      ]
    ],
    "sounds": {
      "ダ": {
        "word": "ダレ",
        "gloss": "谁",
        "compare": "タ"
      },
      "ヂ": {
        "word": "ハナヂ",
        "gloss": "鼻血",
        "compare": "チ"
      },
      "ヅ": {
        "word": "ツヅク",
        "gloss": "继续",
        "compare": "ツ"
      },
      "デ": {
        "word": "デンワ",
        "gloss": "电话",
        "compare": "テ"
      },
      "ド": {
        "word": "マド",
        "gloss": "窗户",
        "compare": "ト"
      }
    },
    "example": "ダ da · ヂ di · ヅ du · デ de · ド do",
    "exampleAudio": "ダ、ヂ、ヅ、デ、ド",
    "tip": "先听清音，再比较右上角符号带来的变化。ぢ、づ与じ、ず通常同音。输入ぢ用 di，づ用 du。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "デ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "デ",
          "ド",
          "ダ",
          "ヂ",
          "ヅ"
        ],
        "answer": "デ"
      },
      "speak": {
        "prompt": "依次读出 デ、ダ",
        "model": "デ、ダ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ド",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "di",
          "du",
          "de",
          "do",
          "da"
        ],
        "answer": "do"
      },
      "write": {
        "prompt": "用片假名输入 de 对应的字形。",
        "answers": [
          "デ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ド",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ダ",
          "ヂ",
          "ヅ",
          "デ",
          "ド"
        ],
        "answer": "ド"
      },
      "speak": {
        "prompt": "依次读出 ド、ダ",
        "model": "ド、ダ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "デ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "du",
          "de",
          "do",
          "da",
          "di"
        ],
        "answer": "de"
      },
      "write": {
        "prompt": "用片假名输入 da 对应的字形。",
        "answers": [
          "ダ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-04",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名浊音 · バ ビ ブ ベ ボ",
    "goal": "听辨浊音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "バ",
        "片假名 · ba"
      ],
      [
        "ビ",
        "片假名 · bi"
      ],
      [
        "ブ",
        "片假名 · bu"
      ],
      [
        "ベ",
        "片假名 · be"
      ],
      [
        "ボ",
        "片假名 · bo"
      ]
    ],
    "sounds": {
      "バ": {
        "word": "バショ",
        "gloss": "地点",
        "compare": "ハ"
      },
      "ビ": {
        "word": "エビ",
        "gloss": "虾",
        "compare": "ヒ"
      },
      "ブ": {
        "word": "ブタ",
        "gloss": "猪",
        "compare": "フ"
      },
      "ベ": {
        "word": "カベ",
        "gloss": "墙壁",
        "compare": "ヘ"
      },
      "ボ": {
        "word": "ボク",
        "gloss": "我",
        "compare": "ホ"
      }
    },
    "example": "バ ba · ビ bi · ブ bu · ベ be · ボ bo",
    "exampleAudio": "バ、ビ、ブ、ベ、ボ",
    "tip": "先听清音，再比较右上角符号带来的变化。对照时留意声带振动。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ボ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ボ",
          "バ",
          "ビ",
          "ブ",
          "ベ"
        ],
        "answer": "ボ"
      },
      "speak": {
        "prompt": "依次读出 ボ、ビ",
        "model": "ボ、ビ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "バ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "bi",
          "bu",
          "be",
          "bo",
          "ba"
        ],
        "answer": "ba"
      },
      "write": {
        "prompt": "用片假名输入 bo 对应的字形。",
        "answers": [
          "ボ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "バ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ビ",
          "ブ",
          "ベ",
          "ボ",
          "バ"
        ],
        "answer": "バ"
      },
      "speak": {
        "prompt": "依次读出 バ、ビ",
        "model": "バ、ビ",
        "criteria": "核对读音、顺序和拍数，留意浊音。"
      },
      "read": {
        "source": "ボ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "bu",
          "be",
          "bo",
          "ba",
          "bi"
        ],
        "answer": "bo"
      },
      "write": {
        "prompt": "用片假名输入 bi 对应的字形。",
        "answers": [
          "ビ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-05",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名半浊音 · パ ピ プ ペ ポ",
    "goal": "听辨半浊音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "パ",
        "片假名 · pa"
      ],
      [
        "ピ",
        "片假名 · pi"
      ],
      [
        "プ",
        "片假名 · pu"
      ],
      [
        "ペ",
        "片假名 · pe"
      ],
      [
        "ポ",
        "片假名 · po"
      ]
    ],
    "sounds": {
      "パ": {
        "word": "パン",
        "gloss": "面包",
        "compare": "バ"
      },
      "ピ": {
        "word": "エンピツ",
        "gloss": "铅笔",
        "compare": "ビ"
      },
      "プ": {
        "word": "プリン",
        "gloss": "布丁",
        "compare": "ブ"
      },
      "ペ": {
        "word": "ペン",
        "gloss": "笔",
        "compare": "ベ"
      },
      "ポ": {
        "word": "サンポ",
        "gloss": "散步",
        "compare": "ボ"
      }
    },
    "example": "パ pa · ピ pi · プ pu · ペ pe · ポ po",
    "exampleAudio": "パ、ピ、プ、ペ、ポ",
    "tip": "先听清音，再比较右上角符号带来的变化。半浊音带小圆圈，分别和同一行的浊音比较。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "パ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "パ",
          "ピ",
          "プ",
          "ペ",
          "ポ"
        ],
        "answer": "パ"
      },
      "speak": {
        "prompt": "依次读出 パ、プ",
        "model": "パ、プ",
        "criteria": "核对读音、顺序和拍数，留意半浊音。"
      },
      "read": {
        "source": "ピ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pi",
          "pu",
          "pe",
          "po",
          "pa"
        ],
        "answer": "pi"
      },
      "write": {
        "prompt": "用片假名输入 pa 对应的字形。",
        "answers": [
          "パ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ピ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "プ",
          "ペ",
          "ポ",
          "パ",
          "ピ"
        ],
        "answer": "ピ"
      },
      "speak": {
        "prompt": "依次读出 ピ、プ",
        "model": "ピ、プ",
        "criteria": "核对读音、顺序和拍数，留意半浊音。"
      },
      "read": {
        "source": "パ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pu",
          "pe",
          "po",
          "pa",
          "pi"
        ],
        "answer": "pa"
      },
      "write": {
        "prompt": "用片假名输入 pu 对应的字形。",
        "answers": [
          "プ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-06",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · キャ キュ キョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "キャ",
        "片假名 · kya"
      ],
      [
        "キュ",
        "片假名 · kyu"
      ],
      [
        "キョ",
        "片假名 · kyo"
      ]
    ],
    "sounds": {
      "キャ": {
        "word": "キャク",
        "gloss": "客人",
        "compare": "キヤ"
      },
      "キュ": {
        "word": "キュウ",
        "gloss": "九",
        "compare": "キユ"
      },
      "キョ": {
        "word": "キョネン",
        "gloss": "去年",
        "compare": "キヨ"
      }
    },
    "example": "キャ kya · キュ kyu · キョ kyo",
    "exampleAudio": "キャ、キュ、キョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "キャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "キャ",
          "キュ",
          "キョ"
        ],
        "answer": "キャ"
      },
      "speak": {
        "prompt": "依次读出 キャ、キョ",
        "model": "キャ、キョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "キュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "kyu",
          "kyo",
          "kya"
        ],
        "answer": "kyu"
      },
      "write": {
        "prompt": "用片假名输入 kya 对应的字形。",
        "answers": [
          "キャ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "キュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "キョ",
          "キャ",
          "キュ"
        ],
        "answer": "キュ"
      },
      "speak": {
        "prompt": "依次读出 キュ、キョ",
        "model": "キュ、キョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "キャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "kyo",
          "kya",
          "kyu"
        ],
        "answer": "kya"
      },
      "write": {
        "prompt": "用片假名输入 kyo 对应的字形。",
        "answers": [
          "キョ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-07",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ギャ ギュ ギョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ギャ",
        "片假名 · gya"
      ],
      [
        "ギュ",
        "片假名 · gyu"
      ],
      [
        "ギョ",
        "片假名 · gyo"
      ]
    ],
    "sounds": {
      "ギャ": {
        "word": "ギャク",
        "gloss": "相反",
        "compare": "キャ"
      },
      "ギュ": {
        "word": "ギュウニク",
        "gloss": "牛肉",
        "compare": "キュ"
      },
      "ギョ": {
        "word": "キンギョ",
        "gloss": "金鱼",
        "compare": "キョ"
      }
    },
    "example": "ギャ gya · ギュ gyu · ギョ gyo",
    "exampleAudio": "ギャ、ギュ、ギョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ギュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ギュ",
          "ギョ",
          "ギャ"
        ],
        "answer": "ギュ"
      },
      "speak": {
        "prompt": "依次读出 ギュ、ギャ",
        "model": "ギュ、ギャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ギョ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gyu",
          "gyo",
          "gya"
        ],
        "answer": "gyo"
      },
      "write": {
        "prompt": "用片假名输入 gyu 对应的字形。",
        "answers": [
          "ギュ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ギョ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ギャ",
          "ギュ",
          "ギョ"
        ],
        "answer": "ギョ"
      },
      "speak": {
        "prompt": "依次读出 ギョ、ギャ",
        "model": "ギョ、ギャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ギュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "gyo",
          "gya",
          "gyu"
        ],
        "answer": "gyu"
      },
      "write": {
        "prompt": "用片假名输入 gya 对应的字形。",
        "answers": [
          "ギャ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-08",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · シャ シュ ショ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "シャ",
        "片假名 · sha"
      ],
      [
        "シュ",
        "片假名 · shu"
      ],
      [
        "ショ",
        "片假名 · sho"
      ]
    ],
    "sounds": {
      "シャ": {
        "word": "シャシン",
        "gloss": "照片",
        "compare": "シヤ"
      },
      "シュ": {
        "word": "シュミ",
        "gloss": "爱好",
        "compare": "シユ"
      },
      "ショ": {
        "word": "トショカン",
        "gloss": "图书馆",
        "compare": "シヨ"
      }
    },
    "example": "シャ sha · シュ shu · ショ sho",
    "exampleAudio": "シャ、シュ、ショ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ショ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ショ",
          "シャ",
          "シュ"
        ],
        "answer": "ショ"
      },
      "speak": {
        "prompt": "依次读出 ショ、シュ",
        "model": "ショ、シュ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "シャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "shu",
          "sho",
          "sha"
        ],
        "answer": "sha"
      },
      "write": {
        "prompt": "用片假名输入 sho 对应的字形。",
        "answers": [
          "ショ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "シャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "シュ",
          "ショ",
          "シャ"
        ],
        "answer": "シャ"
      },
      "speak": {
        "prompt": "依次读出 シャ、シュ",
        "model": "シャ、シュ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ショ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "sho",
          "sha",
          "shu"
        ],
        "answer": "sho"
      },
      "write": {
        "prompt": "用片假名输入 shu 对应的字形。",
        "answers": [
          "シュ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-09",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ジャ ジュ ジョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ジャ",
        "片假名 · ja"
      ],
      [
        "ジュ",
        "片假名 · ju"
      ],
      [
        "ジョ",
        "片假名 · jo"
      ]
    ],
    "sounds": {
      "ジャ": {
        "word": "ジャマ",
        "gloss": "妨碍",
        "compare": "シャ"
      },
      "ジュ": {
        "word": "ジュギョウ",
        "gloss": "课",
        "compare": "シュ"
      },
      "ジョ": {
        "word": "ジョセイ",
        "gloss": "女性",
        "compare": "ショ"
      }
    },
    "example": "ジャ ja · ジュ ju · ジョ jo",
    "exampleAudio": "ジャ、ジュ、ジョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ジャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ジャ",
          "ジュ",
          "ジョ"
        ],
        "answer": "ジャ"
      },
      "speak": {
        "prompt": "依次读出 ジャ、ジョ",
        "model": "ジャ、ジョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ジュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ju",
          "jo",
          "ja"
        ],
        "answer": "ju"
      },
      "write": {
        "prompt": "用片假名输入 ja 对应的字形。",
        "answers": [
          "ジャ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ジュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ジョ",
          "ジャ",
          "ジュ"
        ],
        "answer": "ジュ"
      },
      "speak": {
        "prompt": "依次读出 ジュ、ジョ",
        "model": "ジュ、ジョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ジャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "jo",
          "ja",
          "ju"
        ],
        "answer": "ja"
      },
      "write": {
        "prompt": "用片假名输入 jo 对应的字形。",
        "answers": [
          "ジョ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-10",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · チャ チュ チョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "チャ",
        "片假名 · cha"
      ],
      [
        "チュ",
        "片假名 · chu"
      ],
      [
        "チョ",
        "片假名 · cho"
      ]
    ],
    "sounds": {
      "チャ": {
        "word": "オチャ",
        "gloss": "茶",
        "compare": "チヤ"
      },
      "チュ": {
        "word": "チュウイ",
        "gloss": "注意",
        "compare": "チユ"
      },
      "チョ": {
        "word": "チョキ",
        "gloss": "剪刀手",
        "compare": "チヨ"
      }
    },
    "example": "チャ cha · チュ chu · チョ cho",
    "exampleAudio": "チャ、チュ、チョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "チュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "チュ",
          "チョ",
          "チャ"
        ],
        "answer": "チュ"
      },
      "speak": {
        "prompt": "依次读出 チュ、チャ",
        "model": "チュ、チャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "チョ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "chu",
          "cho",
          "cha"
        ],
        "answer": "cho"
      },
      "write": {
        "prompt": "用片假名输入 chu 对应的字形。",
        "answers": [
          "チュ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "チョ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "チャ",
          "チュ",
          "チョ"
        ],
        "answer": "チョ"
      },
      "speak": {
        "prompt": "依次读出 チョ、チャ",
        "model": "チョ、チャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "チュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "cho",
          "cha",
          "chu"
        ],
        "answer": "chu"
      },
      "write": {
        "prompt": "用片假名输入 cha 对应的字形。",
        "answers": [
          "チャ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-11",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ニャ ニュ ニョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ニャ",
        "片假名 · nya"
      ],
      [
        "ニュ",
        "片假名 · nyu"
      ],
      [
        "ニョ",
        "片假名 · nyo"
      ]
    ],
    "sounds": {
      "ニャ": {
        "word": "ニャン",
        "gloss": "喵",
        "compare": "ニヤ"
      },
      "ニュ": {
        "word": "ニュウガク",
        "gloss": "入学",
        "compare": "ニユ"
      },
      "ニョ": {
        "word": "ニョキニョキ",
        "gloss": "接连冒出",
        "compare": "ニヨ"
      }
    },
    "example": "ニャ nya · ニュ nyu · ニョ nyo",
    "exampleAudio": "ニャ、ニュ、ニョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ニョ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ニョ",
          "ニャ",
          "ニュ"
        ],
        "answer": "ニョ"
      },
      "speak": {
        "prompt": "依次读出 ニョ、ニュ",
        "model": "ニョ、ニュ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ニャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "nyu",
          "nyo",
          "nya"
        ],
        "answer": "nya"
      },
      "write": {
        "prompt": "用片假名输入 nyo 对应的字形。",
        "answers": [
          "ニョ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ニャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ニュ",
          "ニョ",
          "ニャ"
        ],
        "answer": "ニャ"
      },
      "speak": {
        "prompt": "依次读出 ニャ、ニュ",
        "model": "ニャ、ニュ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ニョ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "nyo",
          "nya",
          "nyu"
        ],
        "answer": "nyo"
      },
      "write": {
        "prompt": "用片假名输入 nyu 对应的字形。",
        "answers": [
          "ニュ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-12",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ヒャ ヒュ ヒョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ヒャ",
        "片假名 · hya"
      ],
      [
        "ヒュ",
        "片假名 · hyu"
      ],
      [
        "ヒョ",
        "片假名 · hyo"
      ]
    ],
    "sounds": {
      "ヒャ": {
        "word": "ヒャク",
        "gloss": "一百",
        "compare": "ヒヤ"
      },
      "ヒュ": {
        "word": "ヒュウヒュウ",
        "gloss": "风呼呼吹",
        "compare": "ヒユ"
      },
      "ヒョ": {
        "word": "ヒョウ",
        "gloss": "豹",
        "compare": "ヒヨ"
      }
    },
    "example": "ヒャ hya · ヒュ hyu · ヒョ hyo",
    "exampleAudio": "ヒャ、ヒュ、ヒョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ヒャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ヒャ",
          "ヒュ",
          "ヒョ"
        ],
        "answer": "ヒャ"
      },
      "speak": {
        "prompt": "依次读出 ヒャ、ヒョ",
        "model": "ヒャ、ヒョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ヒュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "hyu",
          "hyo",
          "hya"
        ],
        "answer": "hyu"
      },
      "write": {
        "prompt": "用片假名输入 hya 对应的字形。",
        "answers": [
          "ヒャ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ヒュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ヒョ",
          "ヒャ",
          "ヒュ"
        ],
        "answer": "ヒュ"
      },
      "speak": {
        "prompt": "依次读出 ヒュ、ヒョ",
        "model": "ヒュ、ヒョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ヒャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "hyo",
          "hya",
          "hyu"
        ],
        "answer": "hya"
      },
      "write": {
        "prompt": "用片假名输入 hyo 对应的字形。",
        "answers": [
          "ヒョ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-13",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ビャ ビュ ビョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ビャ",
        "片假名 · bya"
      ],
      [
        "ビュ",
        "片假名 · byu"
      ],
      [
        "ビョ",
        "片假名 · byo"
      ]
    ],
    "sounds": {
      "ビャ": {
        "word": "サンビャク",
        "gloss": "三百",
        "compare": "ヒャ"
      },
      "ビュ": {
        "word": "ビュウビュウ",
        "gloss": "大风呼啸",
        "compare": "ヒュ"
      },
      "ビョ": {
        "word": "ビョウイン",
        "gloss": "医院",
        "compare": "ヒョ"
      }
    },
    "example": "ビャ bya · ビュ byu · ビョ byo",
    "exampleAudio": "ビャ、ビュ、ビョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ビュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ビュ",
          "ビョ",
          "ビャ"
        ],
        "answer": "ビュ"
      },
      "speak": {
        "prompt": "依次读出 ビュ、ビャ",
        "model": "ビュ、ビャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ビョ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "byu",
          "byo",
          "bya"
        ],
        "answer": "byo"
      },
      "write": {
        "prompt": "用片假名输入 byu 对应的字形。",
        "answers": [
          "ビュ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ビョ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ビャ",
          "ビュ",
          "ビョ"
        ],
        "answer": "ビョ"
      },
      "speak": {
        "prompt": "依次读出 ビョ、ビャ",
        "model": "ビョ、ビャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ビュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "byo",
          "bya",
          "byu"
        ],
        "answer": "byu"
      },
      "write": {
        "prompt": "用片假名输入 bya 对应的字形。",
        "answers": [
          "ビャ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-14",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ピャ ピュ ピョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ピャ",
        "片假名 · pya"
      ],
      [
        "ピュ",
        "片假名 · pyu"
      ],
      [
        "ピョ",
        "片假名 · pyo"
      ]
    ],
    "sounds": {
      "ピャ": {
        "word": "ロッピャク",
        "gloss": "六百",
        "compare": "ビャ"
      },
      "ピュ": {
        "word": "ピュウ",
        "gloss": "窜过的声音",
        "compare": "ビュ"
      },
      "ピョ": {
        "word": "ピョン",
        "gloss": "轻快一跳",
        "compare": "ビョ"
      }
    },
    "example": "ピャ pya · ピュ pyu · ピョ pyo",
    "exampleAudio": "ピャ、ピュ、ピョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ピョ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ピョ",
          "ピャ",
          "ピュ"
        ],
        "answer": "ピョ"
      },
      "speak": {
        "prompt": "依次读出 ピョ、ピュ",
        "model": "ピョ、ピュ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ピャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pyu",
          "pyo",
          "pya"
        ],
        "answer": "pya"
      },
      "write": {
        "prompt": "用片假名输入 pyo 对应的字形。",
        "answers": [
          "ピョ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ピャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ピュ",
          "ピョ",
          "ピャ"
        ],
        "answer": "ピャ"
      },
      "speak": {
        "prompt": "依次读出 ピャ、ピュ",
        "model": "ピャ、ピュ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ピョ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "pyo",
          "pya",
          "pyu"
        ],
        "answer": "pyo"
      },
      "write": {
        "prompt": "用片假名输入 pyu 对应的字形。",
        "answers": [
          "ピュ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-15",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · ミャ ミュ ミョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ミャ",
        "片假名 · mya"
      ],
      [
        "ミュ",
        "片假名 · myu"
      ],
      [
        "ミョ",
        "片假名 · myo"
      ]
    ],
    "sounds": {
      "ミャ": {
        "word": "ミャク",
        "gloss": "脉搏",
        "compare": "ミヤ"
      },
      "ミュ": {
        "word": "ミュウジック",
        "gloss": "音乐",
        "compare": "ミユ"
      },
      "ミョ": {
        "word": "ミョウジ",
        "gloss": "姓氏",
        "compare": "ミヨ"
      }
    },
    "example": "ミャ mya · ミュ myu · ミョ myo",
    "exampleAudio": "ミャ、ミュ、ミョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ミャ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ミャ",
          "ミュ",
          "ミョ"
        ],
        "answer": "ミャ"
      },
      "speak": {
        "prompt": "依次读出 ミャ、ミョ",
        "model": "ミャ、ミョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ミュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "myu",
          "myo",
          "mya"
        ],
        "answer": "myu"
      },
      "write": {
        "prompt": "用片假名输入 mya 对应的字形。",
        "answers": [
          "ミャ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ミュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ミョ",
          "ミャ",
          "ミュ"
        ],
        "answer": "ミュ"
      },
      "speak": {
        "prompt": "依次读出 ミュ、ミョ",
        "model": "ミュ、ミョ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "ミャ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "myo",
          "mya",
          "myu"
        ],
        "answer": "mya"
      },
      "write": {
        "prompt": "用片假名输入 myo 对应的字形。",
        "answers": [
          "ミョ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-16",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名拗音 · リャ リュ リョ",
    "goal": "听辨拗音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "リャ",
        "片假名 · rya"
      ],
      [
        "リュ",
        "片假名 · ryu"
      ],
      [
        "リョ",
        "片假名 · ryo"
      ]
    ],
    "sounds": {
      "リャ": {
        "word": "リャク",
        "gloss": "缩略",
        "compare": "リヤ"
      },
      "リュ": {
        "word": "リュウ",
        "gloss": "龙",
        "compare": "リユ"
      },
      "リョ": {
        "word": "リョコウ",
        "gloss": "旅行",
        "compare": "リヨ"
      }
    },
    "example": "リャ rya · リュ ryu · リョ ryo",
    "exampleAudio": "リャ、リュ、リョ",
    "tip": "小写ゃ、ゅ、ょ与前一字合成一拍。大写的や、ゆ、よ各占一拍。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "リュ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "リュ",
          "リョ",
          "リャ"
        ],
        "answer": "リュ"
      },
      "speak": {
        "prompt": "依次读出 リュ、リャ",
        "model": "リュ、リャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "リョ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ryu",
          "ryo",
          "rya"
        ],
        "answer": "ryo"
      },
      "write": {
        "prompt": "用片假名输入 ryu 对应的字形。",
        "answers": [
          "リュ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "リョ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "リャ",
          "リュ",
          "リョ"
        ],
        "answer": "リョ"
      },
      "speak": {
        "prompt": "依次读出 リョ、リャ",
        "model": "リョ、リャ",
        "criteria": "核对读音、顺序和拍数，留意拗音。"
      },
      "read": {
        "source": "リュ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ryo",
          "rya",
          "ryu"
        ],
        "answer": "ryu"
      },
      "write": {
        "prompt": "用片假名输入 rya 对应的字形。",
        "answers": [
          "リャ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-17",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名促音 · キテ キッテ カッタ",
    "goal": "听辨促音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "キテ",
        "片假名 · kite"
      ],
      [
        "キッテ",
        "片假名 · kitte"
      ],
      [
        "カッタ",
        "片假名 · katta"
      ]
    ],
    "sounds": {
      "キテ": {
        "word": "キテ",
        "gloss": "来",
        "compare": "キッテ"
      },
      "キッテ": {
        "word": "キッテ",
        "gloss": "邮票",
        "compare": "キテ"
      },
      "カッタ": {
        "word": "カッタ",
        "gloss": "买了",
        "compare": "カタ"
      }
    },
    "example": "キテ kite · キッテ kitte · カッタ katta",
    "exampleAudio": "キテ、キッテ、カッタ",
    "tip": "小っ／ッ占一拍，停住后再发下一个辅音。输入时重复下一辅音。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "キテ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "カッタ",
          "キテ",
          "キッテ"
        ],
        "answer": "キテ"
      },
      "speak": {
        "prompt": "依次读出 キテ、カッタ",
        "model": "キテ、カッタ",
        "criteria": "核对读音、顺序和拍数，留意促音。"
      },
      "read": {
        "source": "キッテ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "kitte",
          "katta",
          "kite"
        ],
        "answer": "kitte"
      },
      "write": {
        "prompt": "用片假名输入 kite 对应的字形。",
        "answers": [
          "キテ"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "キッテ",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "キッテ",
          "カッタ",
          "キテ"
        ],
        "answer": "キッテ"
      },
      "speak": {
        "prompt": "依次读出 キッテ、カッタ",
        "model": "キッテ、カッタ",
        "criteria": "核对读音、顺序和拍数，留意促音。"
      },
      "read": {
        "source": "キテ",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "katta",
          "kite",
          "kitte"
        ],
        "answer": "kite"
      },
      "write": {
        "prompt": "用片假名输入 katta 对应的字形。",
        "answers": [
          "カッタ"
        ]
      }
    }
  },
  {
    "id": "ja-11-kata-18",
    "lang": "ja",
    "track": "kanaPlus",
    "level": "零基础",
    "license": "原创 · MIT",
    "title": "片假名长音 · ビル ビール ケーキ",
    "goal": "听辨长音，按拍朗读并独立输入片假名。",
    "phrases": [
      [
        "ビル",
        "片假名 · biru"
      ],
      [
        "ビール",
        "片假名 · bi-ru"
      ],
      [
        "ケーキ",
        "片假名 · ke-ki"
      ]
    ],
    "sounds": {
      "ビル": {
        "word": "ビル",
        "gloss": "大楼",
        "compare": "ビール"
      },
      "ビール": {
        "word": "ビール",
        "gloss": "啤酒",
        "compare": "ビル"
      },
      "ケーキ": {
        "word": "ケーキ",
        "gloss": "蛋糕",
        "compare": "ケキ"
      }
    },
    "example": "ビル biru · ビール bi-ru · ケーキ ke-ki",
    "exampleAudio": "ビル、ビール、ケーキ",
    "tip": "长音多占一拍。平假名留意元音，片假名用长音符号 ー，键入连字符。 例词按本组字形标音。",
    "practice": {
      "listen": {
        "source": "ビル",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ビル",
          "ビール",
          "ケーキ"
        ],
        "answer": "ビル"
      },
      "speak": {
        "prompt": "依次读出 ビル、ケーキ",
        "model": "ビル、ケーキ",
        "criteria": "核对读音、顺序和拍数，留意长音。"
      },
      "read": {
        "source": "ビール",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "bi-ru",
          "ke-ki",
          "biru"
        ],
        "answer": "bi-ru"
      },
      "write": {
        "prompt": "用片假名输入 biru 对应的字形。",
        "answers": [
          "ビル"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "ビール",
        "prompt": "听完后选出对应的片假名。",
        "options": [
          "ケーキ",
          "ビル",
          "ビール"
        ],
        "answer": "ビール"
      },
      "speak": {
        "prompt": "依次读出 ビール、ケーキ",
        "model": "ビール、ケーキ",
        "criteria": "核对读音、顺序和拍数，留意长音。"
      },
      "read": {
        "source": "ビル",
        "prompt": "选择对应的日语键盘输入串。",
        "options": [
          "ke-ki",
          "biru",
          "bi-ru"
        ],
        "answer": "biru"
      },
      "write": {
        "prompt": "用片假名输入 ke-ki 对应的字形。",
        "answers": [
          "ケーキ"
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
  },
  {
    "id": "ja-31-weekend",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "聊周末去向",
    "goal": "说清哪天去了哪里，追问朋友的经历。",
    "phrases": [
      [
        "昨日",
        "昨天 きのう"
      ],
      [
        "公園",
        "公园（こうえん）"
      ]
    ],
    "example": "昨日、公園に行きました。 — 昨天我去了公园。",
    "tip": "行きます 变成 行きました 表示去了。把地点换成图书馆，再加 か 提问。",
    "practice": {
      "listen": {
        "source": "土曜日は海に、日曜日は公園に行きました。",
        "prompt": "周六去了哪儿？",
        "options": [
          "海边",
          "书店",
          "公园"
        ],
        "answer": "海边"
      },
      "speak": {
        "prompt": "向同学说你周日去了海边。",
        "model": "日曜日に海に行きました。",
        "criteria": "说出周日、海边和过去的动作。"
      },
      "read": {
        "source": "土曜日は家にいました。日曜日は動物園に行きました。",
        "prompt": "哪天去了动物园？",
        "options": [
          "两天都去",
          "周六",
          "周日"
        ],
        "answer": "周日"
      },
      "write": {
        "prompt": "告诉朋友昨天去了图书馆。用 図書館 和礼貌过去式。",
        "answers": [
          "昨日図書館に行きました。",
          "昨日、図書館に行きました。",
          "昨日図書館へ行きました。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "動物園に行く予定でしたが、家にいました。",
        "prompt": "最后在哪里？",
        "options": [
          "家里",
          "学校",
          "动物园"
        ],
        "answer": "家里"
      },
      "speak": {
        "prompt": "问同伴昨天去没去动物园。",
        "model": "昨日、動物園に行きましたか。",
        "criteria": "问的是昨天是否去过，地点是动物园。"
      },
      "read": {
        "source": "妹と市場に行きました。父は家にいました。",
        "prompt": "谁一起去了市场？",
        "options": [
          "妹妹",
          "爸爸",
          "朋友"
        ],
        "answer": "妹妹"
      },
      "write": {
        "prompt": "问朋友周六去了公园吗。用 公園 和礼貌疑问句。",
        "answers": [
          "土曜日に公園に行きましたか。",
          "土曜日、公園に行きましたか。",
          "土曜日は公園に行きましたか。"
        ]
      }
    }
  },
  {
    "id": "ja-32-breakfast",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "聊早餐和习惯",
    "goal": "分清平时吃什么和今天实际吃了什么。",
    "phrases": [
      [
        "普段",
        "平时（ふだん）"
      ],
      [
        "パン",
        "面包"
      ]
    ],
    "example": "普段はパンを食べます。 — 我平时吃面包。",
    "tip": "食べます 是习惯，食べました 是已吃，食べませんでした 是没吃。换食物各说一遍。",
    "practice": {
      "listen": {
        "source": "普段は卵を食べますが、今朝はご飯を食べました。",
        "prompt": "今天早上吃了什么？",
        "options": [
          "鸡蛋",
          "面包",
          "米饭"
        ],
        "answer": "米饭"
      },
      "speak": {
        "prompt": "告诉室友今早吃了面包。",
        "model": "今朝パンを食べました。",
        "criteria": "有今早、面包和已完成的动作。"
      },
      "read": {
        "source": "朝食の記録：月曜はご飯、火曜は卵、水曜はパン。",
        "prompt": "周二早餐吃什么？",
        "options": [
          "鸡蛋",
          "米饭",
          "面包"
        ],
        "answer": "鸡蛋"
      },
      "write": {
        "prompt": "给朋友写今早吃了鸡蛋。用 今朝 和 卵。",
        "answers": [
          "今朝卵を食べました。",
          "今朝、卵を食べました。",
          "今朝は卵を食べました。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "お茶を飲んで、果物を食べました。パンは食べませんでした。",
        "prompt": "没吃什么？",
        "options": [
          "两样都没吃",
          "面包",
          "水果"
        ],
        "answer": "面包"
      },
      "speak": {
        "prompt": "告诉朋友早上没吃鸡蛋。",
        "model": "今朝は卵を食べませんでした。",
        "criteria": "否定过去，说明食物和时间。"
      },
      "read": {
        "source": "昨日は朝ご飯を食べませんでした。今日は八時にスープを飲みました。",
        "prompt": "哪天没吃早餐？",
        "options": [
          "今天",
          "昨天",
          "两天"
        ],
        "answer": "昨天"
      },
      "write": {
        "prompt": "给朋友写昨天没吃面包。用 昨日 和礼貌否定式。",
        "answers": [
          "昨日はパンを食べませんでした。",
          "昨日パンを食べませんでした。",
          "昨日、パンは食べませんでした。",
          "昨日はパンは食べませんでした。"
        ]
      }
    }
  },
  {
    "id": "ja-33-photos",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "分享旅行照片",
    "goal": "说出照片由谁拍、在哪里拍，征求分享许可。",
    "phrases": [
      [
        "写真",
        "照片（しゃしん）"
      ],
      [
        "カメラ",
        "相机"
      ]
    ],
    "example": "京都でこの写真を撮りました。 — 这张照片是我在京都拍的。",
    "tip": "撮る 的礼貌过去式是 撮りました。动作地点用 で，把京都换成东京再说。",
    "practice": {
      "listen": {
        "source": "兄が写真を撮りました。私がカメラを貸しました。",
        "prompt": "谁拍的照片？",
        "options": [
          "朋友",
          "说话人",
          "哥哥"
        ],
        "answer": "哥哥"
      },
      "speak": {
        "prompt": "告诉朋友这张照片是昨天拍的，说清是你拍的。",
        "model": "昨日、私がこの写真を撮りました。",
        "criteria": "明确拍照人、这张照片和昨天。"
      },
      "read": {
        "source": "湖のアルバム。五月は京都、六月は大阪、七月は東京。",
        "prompt": "大阪照片是几月的？",
        "options": [
          "七月",
          "六月",
          "五月"
        ],
        "answer": "六月"
      },
      "write": {
        "prompt": "告诉同伴你在大阪拍了这张照片。用 この 和 大阪。",
        "answers": [
          "大阪でこの写真を撮りました。",
          "この写真を大阪で撮りました。",
          "私は大阪でこの写真を撮りました。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "山の写真は送ってもいいですが、家族の写真は送らないでください。",
        "prompt": "允许分享哪张？",
        "options": [
          "山景",
          "全家福",
          "两张都可以"
        ],
        "answer": "山景"
      },
      "speak": {
        "prompt": "问朋友能否把这张照片发给姐姐。",
        "model": "この写真を姉に送ってもいいですか。",
        "criteria": "要征得同意，说明照片和接收人。"
      },
      "read": {
        "source": "グループには海の写真だけ送ってください。他の写真は送らないでください。",
        "prompt": "群里应发哪张？",
        "options": [
          "家庭照",
          "山景",
          "海边"
        ],
        "answer": "海边"
      },
      "write": {
        "prompt": "问朋友能把这张照片发给妈妈吗。用 母 和许可句式。",
        "answers": [
          "母にこの写真を送ってもいいですか。",
          "この写真を母に送ってもいいですか。",
          "この写真を母に送っても良いですか。"
        ]
      }
    }
  },
  {
    "id": "ja-34-film",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "聊观影感受",
    "goal": "区别故事和音乐的评价，用过去式表达感受。",
    "phrases": [
      [
        "映画",
        "电影（えいが）"
      ],
      [
        "面白い",
        "有趣的（おもしろい）"
      ]
    ],
    "example": "映画は面白かったです。 — 电影很有趣。",
    "tip": "い 形容词去掉末尾 い 加 かったです 表过去。试把 長い 改成过去式。",
    "practice": {
      "listen": {
        "source": "話は短かったですが、音楽はきれいでした。",
        "prompt": "什么被称赞为优美？",
        "options": [
          "音乐",
          "画面",
          "故事"
        ],
        "answer": "音乐"
      },
      "speak": {
        "prompt": "告诉朋友故事很有趣，但很长。",
        "model": "話は面白かったですが、長かったです。",
        "criteria": "同时表达有趣和长，指过去看的故事。"
      },
      "read": {
        "source": "映画の会：一本目は面白かったです。二本目は怖かったです。",
        "prompt": "哪部吓人？",
        "options": [
          "两部",
          "第一部",
          "第二部"
        ],
        "answer": "第二部"
      },
      "write": {
        "prompt": "告诉同学电影很长，指刚看完的那部。用 映画 和 長い 的过去式。",
        "answers": [
          "映画は長かったです。",
          "この映画は長かったです。",
          "あの映画は長かったです。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "一本目はつまらなかったです。二本目のほうがずっとよかったです。",
        "prompt": "更喜欢哪一部？",
        "options": [
          "一样喜欢",
          "第一部",
          "第二部"
        ],
        "answer": "第二部"
      },
      "speak": {
        "prompt": "问朋友昨天看的电影有趣吗。",
        "model": "昨日の映画は面白かったですか。",
        "criteria": "口头提问，有昨天和有趣两个信息。"
      },
      "read": {
        "source": "音楽は大好きでしたが、最後は悲しかったです。",
        "prompt": "哪一部分让人难过？",
        "options": [
          "结尾",
          "音乐",
          "开头"
        ],
        "answer": "结尾"
      },
      "write": {
        "prompt": "告诉朋友两部电影都很有趣。用 二本 和 面白い。",
        "answers": [
          "二本とも面白かったです。",
          "映画は二本とも面白かったです。",
          "二本の映画は両方とも面白かったです。"
        ]
      }
    }
  },
  {
    "id": "ja-35-class",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "复盘第一堂课",
    "goal": "区分已经学过和还没学过的内容，描述上课体验。",
    "phrases": [
      [
        "授業",
        "课（じゅぎょう）"
      ],
      [
        "難しい",
        "难的（むずかしい）"
      ]
    ],
    "example": "最初の授業は難しかったです。 — 第一堂课很难。",
    "tip": "学びました 表示学了，まだ学んでいません 表示还没有学。试换成学新词和学语法。",
    "practice": {
      "listen": {
        "source": "単語を五つ学んで、文を二つ書きました。",
        "prompt": "写了几句话？",
        "options": [
          "两句",
          "五句",
          "七句"
        ],
        "answer": "两句"
      },
      "speak": {
        "prompt": "告诉老师昨天学了三个新词。",
        "model": "昨日、新しい単語を三つ学びました。",
        "criteria": "提到昨天、三个和新词。"
      },
      "read": {
        "source": "月曜は読む練習、火曜は書く練習、金曜は話す練習。",
        "prompt": "哪天练写作？",
        "options": [
          "周一",
          "周二",
          "周五"
        ],
        "answer": "周二"
      },
      "write": {
        "prompt": "给同学写昨天学了两个新词。用 単語 和 二つ。",
        "answers": [
          "昨日新しい単語を二つ学びました。",
          "昨日、新しい単語を二つ学びました。",
          "昨日は新しい単語を二つ学びました。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "読むのは簡単でした。書くのは難しかったので、もう一度練習しました。",
        "prompt": "为什么又练了一遍？",
        "options": [
          "听不清",
          "读很难",
          "写很难"
        ],
        "answer": "写很难"
      },
      "speak": {
        "prompt": "向同伴说明昨天的课并不难。",
        "model": "昨日の授業は難しくなかったです。",
        "criteria": "说明昨天的课，正确表达不难。"
      },
      "read": {
        "source": "単語は学びましたが、文法はまだ学んでいません。",
        "prompt": "哪项还没学？",
        "options": [
          "两项都没学",
          "语法",
          "单词"
        ],
        "answer": "语法"
      },
      "write": {
        "prompt": "给朋友写今天的课很简单。用 今日 和 簡単，礼貌过去式。",
        "answers": [
          "今日の授業は簡単でした。",
          "今日は授業が簡単でした。",
          "今日の授業はかんたんでした。"
        ]
      }
    }
  },
  {
    "id": "ja-36-call",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "接电话时说明近况",
    "goal": "听出对方在做什么，约定回电。",
    "phrases": [
      [
        "折り返す",
        "回电话（おりかえす）"
      ],
      [
        "会議",
        "会议（かいぎ）"
      ]
    ],
    "example": "今、会議中です。 — 我正在开会。",
    "tip": "名词加 中 表示正在进行，动作可用 ています。把开会换成吃饭。",
    "practice": {
      "listen": {
        "source": "今は運転中です。昼ご飯の後で折り返します。",
        "prompt": "何时回电？",
        "options": [
          "午饭后",
          "午饭前",
          "开车时"
        ],
        "answer": "午饭后"
      },
      "speak": {
        "prompt": "告诉同事正在吃饭，稍后回电话。",
        "model": "今、食事中です。後で折り返します。",
        "criteria": "说出正在吃饭和稍后回电。"
      },
      "read": {
        "source": "正午まで席にいます。二時から四時までは会議です。",
        "prompt": "下午三点在做什么？",
        "options": [
          "开会",
          "吃饭",
          "在工位"
        ],
        "answer": "开会"
      },
      "write": {
        "prompt": "告诉朋友你现在正在工作。用 今 和 仕事，礼貌体。",
        "answers": [
          "今仕事中です。",
          "今、仕事中です。",
          "今仕事をしています。",
          "今、仕事をしています。",
          "今は仕事中です。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "仕事は終わりましたが、今は電車の中です。メッセージをください。",
        "prompt": "现在在哪里？",
        "options": [
          "家里",
          "电车上",
          "办公室"
        ],
        "answer": "电车上"
      },
      "speak": {
        "prompt": "请同伴晚饭后给你回电话。",
        "model": "晩ご飯の後で折り返してください。",
        "criteria": "要求回电，约在晚饭后。"
      },
      "read": {
        "source": "授業中は電話に出られません。授業の前に電話してください。正午なら大丈夫です。",
        "prompt": "何时要求来电？",
        "options": [
          "课前",
          "只限课后",
          "上课时"
        ],
        "answer": "课前"
      },
      "write": {
        "prompt": "给同事写你会在会议后回电。用 会議 和 折り返す。",
        "answers": [
          "会議の後で折り返します。",
          "会議の後に折り返します。",
          "会議が終わったら折り返します。"
        ]
      }
    }
  },
  {
    "id": "ja-37-cooking",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "厨房里分工",
    "goal": "听懂正在做的步骤，告诉家人还要准备什么。",
    "phrases": [
      [
        "切る",
        "切（きる）"
      ],
      [
        "洗う",
        "洗 あらう"
      ]
    ],
    "example": "お米を洗っています。 — 我在洗米。",
    "tip": "洗う 变 洗っています，切る 变 切っています。换成切洋葱再开口。",
    "practice": {
      "listen": {
        "source": "にんじんを切っています。トマトを洗ってくれますか。",
        "prompt": "请你洗什么？",
        "options": [
          "米",
          "胡萝卜",
          "番茄"
        ],
        "answer": "番茄"
      },
      "speak": {
        "prompt": "告诉家人正在切洋葱，请他们洗米。",
        "model": "玉ねぎを切っています。お米を洗ってくれますか。",
        "criteria": "自己的动作与对方的任务都清楚。"
      },
      "read": {
        "source": "カイは米を洗う。エミは玉ねぎを切る。父はスープを作る。",
        "prompt": "谁切洋葱？",
        "options": [
          "Emi（エミ）",
          "凯（Kai）",
          "爸爸"
        ],
        "answer": "Emi（エミ）"
      },
      "write": {
        "prompt": "告诉室友自己正在切番茄。用 トマト 和进行表达。",
        "answers": [
          "トマトを切っています。",
          "今トマトを切っています。",
          "今、トマトを切っています。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "野菜は洗いました。今はスープを作っています。",
        "prompt": "现在做什么？",
        "options": [
          "洗菜",
          "切菜",
          "做汤"
        ],
        "answer": "做汤"
      },
      "speak": {
        "prompt": "告诉家人洗完米了，正在切菜。",
        "model": "お米を洗いました。今は野菜を切っています。",
        "criteria": "先完成和正在进行的动作有区别。"
      },
      "read": {
        "source": "まずにんじんを洗います。切ってからスープを作ります。",
        "prompt": "洗完胡萝卜后紧接着做什么？",
        "options": [
          "开始煮汤",
          "切胡萝卜",
          "洗米"
        ],
        "answer": "切胡萝卜"
      },
      "write": {
        "prompt": "告诉室友已经洗了苹果。用 りんご 和礼貌过去式。",
        "answers": [
          "りんごを洗いました。",
          "りんごは洗いました。",
          "もうりんごを洗いました。",
          "リンゴを洗いました。"
        ]
      }
    }
  },
  {
    "id": "ja-38-chores",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "合租家务",
    "goal": "从轮值表读出谁负责哪一天，说明进度。",
    "phrases": [
      [
        "掃除する",
        "打扫（そうじする）"
      ],
      [
        "台所",
        "厨房 だいどころ"
      ]
    ],
    "example": "台所を掃除しています。 — 我在打扫厨房。",
    "tip": "掃除しています 与 掃除しました 分别表示正在做和做过了。换成自己的房间。",
    "practice": {
      "listen": {
        "source": "お風呂場は掃除しました。今は廊下を掃除しています。",
        "prompt": "现在打扫哪里？",
        "options": [
          "浴室",
          "走廊",
          "厨房"
        ],
        "answer": "走廊"
      },
      "speak": {
        "prompt": "告诉室友你昨天打扫了厨房。",
        "model": "昨日、台所を掃除しました。",
        "criteria": "明确昨天、厨房和已完成。"
      },
      "read": {
        "source": "台所当番は月曜がサム、火曜がキム、金曜がリーです。",
        "prompt": "周二谁值日？",
        "options": [
          "Lee",
          "Sam",
          "Kim"
        ],
        "answer": "Kim"
      },
      "write": {
        "prompt": "告诉室友你正在打扫自己的房间。用 自分の部屋 和礼貌体。",
        "answers": [
          "自分の部屋を掃除しています。",
          "今自分の部屋を掃除しています。",
          "今、自分の部屋を掃除しています。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "今日は私が掃除する番です。あなたは明日です。",
        "prompt": "听话人哪天打扫？",
        "options": [
          "明天",
          "今天",
          "昨天"
        ],
        "answer": "明天"
      },
      "speak": {
        "prompt": "向室友确认今天是否轮到你自己打扫。",
        "model": "今日は私が掃除する番ですか。",
        "criteria": "确认今天和自己是否轮值。"
      },
      "read": {
        "source": "廊下は終わりました。台所はこれからです。お風呂場は明日にしましょう。",
        "prompt": "哪里已打扫完？",
        "options": [
          "浴室",
          "走廊",
          "厨房"
        ],
        "answer": "走廊"
      },
      "write": {
        "prompt": "告诉室友你们昨天打扫了走廊。用 私たち 和 廊下。",
        "answers": [
          "私たちは昨日廊下を掃除しました。",
          "昨日私たちは廊下を掃除しました。",
          "昨日、私たちは廊下を掃除しました。"
        ]
      }
    }
  },
  {
    "id": "ja-39-pickup",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "接人时辨认衣着",
    "goal": "通过衣服特征找到人，并核实身份。",
    "phrases": [
      [
        "着る",
        "穿上衣（きる）"
      ],
      [
        "ジャケット",
        "夹克"
      ]
    ],
    "example": "青いジャケットを着ています。 — 我穿着蓝夹克。",
    "tip": "上衣用 着ています，鞋用 履いています。把蓝夹克换成黑鞋再描述。",
    "practice": {
      "listen": {
        "source": "妹は赤いジャケットを着て、黒いかばんを持っています。",
        "prompt": "夹克什么颜色？",
        "options": [
          "红色",
          "蓝色",
          "黑色"
        ],
        "answer": "红色"
      },
      "speak": {
        "prompt": "告诉接站的人你穿白衬衫。",
        "model": "白いシャツを着ています。",
        "criteria": "明确自己、白色与衬衫。"
      },
      "read": {
        "source": "ベンは緑のシャツです。弟は青いシャツです。",
        "prompt": "Ben 穿什么颜色？",
        "options": [
          "蓝色",
          "红色",
          "绿色"
        ],
        "answer": "绿色"
      },
      "write": {
        "prompt": "告诉朋友你穿着黑夹克。用 黒い 和 着る。",
        "answers": [
          "黒いジャケットを着ています。",
          "私は黒いジャケットを着ています。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "青い靴を履いている人は父です。私は白い靴を履いています。",
        "prompt": "谁穿蓝鞋？",
        "options": [
          "两人都穿",
          "爸爸",
          "说话人"
        ],
        "answer": "爸爸"
      },
      "speak": {
        "prompt": "问同伴穿红夹克的人是不是他哥哥。",
        "model": "赤いジャケットを着ている人はお兄さんですか。",
        "criteria": "用颜色和衣物指人，询问关系。"
      },
      "read": {
        "source": "ミアは赤い靴と白いかばん、エバは黒い靴と赤いかばんです。",
        "prompt": "谁拿着红色的包？",
        "options": [
          "Mia",
          "Eva",
          "两人"
        ],
        "answer": "Eva"
      },
      "write": {
        "prompt": "告诉朋友你妹妹穿着黑鞋。用 妹 和 履く。",
        "answers": [
          "妹は黒い靴を履いています。",
          "妹が黒い靴を履いています。",
          "妹は黒い靴をはいています。"
        ]
      }
    }
  },
  {
    "id": "ja-40-queue",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "排队和等位",
    "goal": "问清还要等多久，转告同伴队伍进度。",
    "phrases": [
      [
        "列",
        "队伍（れつ）"
      ],
      [
        "待つ",
        "等待（まつ）"
      ]
    ],
    "example": "列に並んでいます。 — 我们在排队。",
    "tip": "あと何人 问还剩几人，あと何分 问还剩几分钟。试着用具体数字回答。",
    "practice": {
      "listen": {
        "source": "前に三人います。待ち時間は十分です。",
        "prompt": "还需等几分钟？",
        "options": [
          "三分钟",
          "十分钟",
          "十三分钟"
        ],
        "answer": "十分钟"
      },
      "speak": {
        "prompt": "向店员询问还要等几分钟。",
        "model": "あと何分待ちますか。",
        "criteria": "明确要问剩余分钟数。"
      },
      "read": {
        "source": "八番はご案内中、次は九番です。十番はお待ちください。",
        "prompt": "下一个号码是几号？",
        "options": [
          "十号",
          "八号",
          "九号"
        ],
        "answer": "九号"
      },
      "write": {
        "prompt": "告诉朋友我们还要等五分钟。用 あと 和 五分。",
        "answers": [
          "あと五分待ちます。",
          "あと五分待つ必要があります。",
          "あと五分待たないといけません。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "外の列は長いです。中で待っているのは二人だけです。",
        "prompt": "里面有几人在等？",
        "options": [
          "两人",
          "没有人",
          "三人"
        ],
        "answer": "两人"
      },
      "speak": {
        "prompt": "告诉同伴你在外面排队。",
        "model": "外で列に並んでいます。",
        "criteria": "正在排队且位置在室外。"
      },
      "read": {
        "source": "Ａ列は六人、Ｂ列は四人、Ｃ列は受付終了です。",
        "prompt": "开放队伍中哪队短？",
        "options": [
          "B",
          "A",
          "C"
        ],
        "answer": "B"
      },
      "write": {
        "prompt": "问朋友前面还有几个人。用 前 和 何人，礼貌问句。",
        "answers": [
          "前に何人いますか。",
          "前にあと何人いますか。",
          "私たちの前に何人いますか。"
        ]
      }
    }
  },
  {
    "id": "ja-41-routes",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "比较出行路线",
    "goal": "比较时间与费用，说明选择依据。",
    "phrases": [
      [
        "速い",
        "快（はやい）"
      ],
      [
        "安い",
        "便宜 やすい"
      ]
    ],
    "example": "電車はバスより速いです。 — 电车比公交车快。",
    "tip": "「甲は乙より速い」表示甲更快。把 速い 换成 安い，注意参照对象。",
    "practice": {
      "listen": {
        "source": "バスは安いですが、電車のほうが十分早く着きます。",
        "prompt": "想省时间选什么？",
        "options": [
          "电车",
          "用时一样",
          "公交车"
        ],
        "answer": "电车"
      },
      "speak": {
        "prompt": "告诉朋友公交车比电车便宜。",
        "model": "バスは電車より安いです。",
        "criteria": "比较两种车，便宜的一方是公交车。"
      },
      "read": {
        "source": "町までバスで三十五分、電車で二十分、タクシーで二十五分。",
        "prompt": "哪种最快？",
        "options": [
          "出租车",
          "公交车",
          "电车"
        ],
        "answer": "电车"
      },
      "write": {
        "prompt": "告诉朋友出租车比公交车快。用 タクシー 和 より。",
        "answers": [
          "タクシーはバスより速いです。",
          "バスよりタクシーのほうが速いです。",
          "タクシーのほうがバスより速いです。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "歩くと二十分、自転車なら十分です。",
        "prompt": "骑车要多久？",
        "options": [
          "二十分钟",
          "三十分钟",
          "十分钟"
        ],
        "answer": "十分钟"
      },
      "speak": {
        "prompt": "向朋友确认骑车是否比走路快。",
        "model": "歩くより自転車のほうが速いですか。",
        "criteria": "问句比较骑车和步行的速度。"
      },
      "read": {
        "source": "電車は五百円、バスは三百円、レンタサイクルは二百円です。",
        "prompt": "哪种最省钱？",
        "options": [
          "公交车",
          "租自行车",
          "电车"
        ],
        "answer": "租自行车"
      },
      "write": {
        "prompt": "告诉朋友电车比出租车便宜。用 電車 和 より。",
        "answers": [
          "電車はタクシーより安いです。",
          "タクシーより電車のほうが安いです。",
          "電車のほうがタクシーより安いです。"
        ]
      }
    }
  },
  {
    "id": "ja-42-rooms",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "挑选合租房间",
    "goal": "比较房间大小、采光与安静程度。",
    "phrases": [
      [
        "静か",
        "安静（しずか）"
      ],
      [
        "明るい",
        "明亮（あかるい）"
      ]
    ],
    "example": "この部屋のほうが明るいです。 — 这间更明亮。",
    "tip": "明るい 是 い 形容词，静か 修饰名词时加 な。说出明亮的房间和安静的房间。",
    "practice": {
      "listen": {
        "source": "手前の部屋は広いですが、奥の部屋のほうが静かです。",
        "prompt": "想避开噪音选哪间？",
        "options": [
          "前面那间",
          "里面那间",
          "两间一样"
        ],
        "answer": "里面那间"
      },
      "speak": {
        "prompt": "向房东提出想看一间安静的房间。",
        "model": "静かな部屋を見たいです。",
        "criteria": "提出看房请求，强调安静。"
      },
      "read": {
        "source": "Ａ室は広くて暗いです。Ｂ室は狭くて日当たりがいいです。Ｃ室は狭くて暗いです。",
        "prompt": "哪间日照好？",
        "options": [
          "B",
          "C",
          "A"
        ],
        "answer": "B"
      },
      "write": {
        "prompt": "告诉室友这间房更安静。用 この部屋 和 ほう。",
        "answers": [
          "この部屋のほうが静かです。",
          "この部屋の方が静かです。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "上の部屋は明るいですが、押し入れがありません。",
        "prompt": "楼上的房间缺什么？",
        "options": [
          "壁橱",
          "采光",
          "窗户"
        ],
        "answer": "壁橱"
      },
      "speak": {
        "prompt": "问房东有没有更大的房间。",
        "model": "もっと広い部屋はありますか。",
        "criteria": "询问可用房间，要求更大。"
      },
      "read": {
        "source": "東の部屋は机付き、西の部屋はベッドのみ、北の部屋は家具なし。",
        "prompt": "哪间有书桌？",
        "options": [
          "北边",
          "西边",
          "东边"
        ],
        "answer": "东边"
      },
      "write": {
        "prompt": "给房东留言，想看明亮的房间。用 明るい 和 見たい。",
        "answers": [
          "明るい部屋を見たいです。",
          "明るい部屋が見たいです。"
        ]
      }
    }
  },
  {
    "id": "ja-43-size",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "试穿后换尺码",
    "goal": "表达太紧、太长并要求换另一件。",
    "phrases": [
      [
        "小さすぎる",
        "太小（ちいさすぎる）"
      ],
      [
        "試着する",
        "试穿（しちゃくする）"
      ]
    ],
    "example": "このシャツは小さすぎます。 — 这件衬衫太小。",
    "tip": "小さい 去掉 い 接 すぎます 表示太小。把它换成 大きい，再提出试穿请求。",
    "practice": {
      "listen": {
        "source": "ジャケットはちょうどいいですが、シャツは大きすぎます。",
        "prompt": "什么太大了？",
        "options": [
          "夹克",
          "衬衫",
          "两件都大"
        ],
        "answer": "衬衫"
      },
      "speak": {
        "prompt": "问能否试穿小一点的衬衫。",
        "model": "もっと小さいシャツを試着してもいいですか。",
        "criteria": "请求试穿，指定小一点的衬衫。"
      },
      "read": {
        "source": "青いコートは袖が短すぎます。黒は重すぎます。灰色はぴったりです。",
        "prompt": "哪个颜色合适？",
        "options": [
          "蓝色",
          "灰色",
          "黑色"
        ],
        "answer": "灰色"
      },
      "write": {
        "prompt": "告诉店员这件夹克太大。用 この 和 すぎます。",
        "answers": [
          "このジャケットは大きすぎます。",
          "このジャケットが大きすぎます。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "靴がきつすぎます。もっと大きいサイズはありますか。",
        "prompt": "顾客想怎么换？",
        "options": [
          "换小",
          "换大",
          "只换颜色"
        ],
        "answer": "换大"
      },
      "speak": {
        "prompt": "告诉店员裤子太长，想看短一点的。",
        "model": "このズボンは長すぎます。もっと短いのはありますか。",
        "criteria": "先说明裤长问题，再要短一点的。"
      },
      "read": {
        "source": "Ｓは売り切れです。ＭとＬは在庫があります。",
        "prompt": "哪个尺码没有了？",
        "options": [
          "M",
          "S",
          "L"
        ],
        "answer": "S"
      },
      "write": {
        "prompt": "问店员可以试穿这件外套吗。用 この 和 試着。",
        "answers": [
          "このコートを試着してもいいですか。",
          "このコートは試着してもいいですか。",
          "このコートを試着しても良いですか。"
        ]
      }
    }
  },
  {
    "id": "ja-44-menu",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "比较午餐套餐",
    "goal": "看懂套餐内容和另付费用，向朋友推荐。",
    "phrases": [
      [
        "定食",
        "套餐（ていしょく）"
      ],
      [
        "サラダ",
        "沙拉"
      ]
    ],
    "example": "この定食にはスープが付きます。 — 这个套餐含汤。",
    "tip": "付きます 表示附带，別料金です 表示另收费。问套餐是否附沙拉时在句尾加 か。",
    "practice": {
      "listen": {
        "source": "ランチにはお茶が付きます。コーヒーは別料金です。",
        "prompt": "哪种饮料要另付钱？",
        "options": [
          "两种都要",
          "咖啡",
          "茶"
        ],
        "answer": "咖啡"
      },
      "speak": {
        "prompt": "向服务员问午餐是否包含汤。",
        "model": "ランチにスープは付きますか。",
        "criteria": "问的是午餐价格是否包括汤。"
      },
      "read": {
        "source": "Ａはご飯とスープ、Ｂはご飯とサラダ、Ｃは麺とお茶です。",
        "prompt": "想吃米饭和沙拉选哪份？",
        "options": [
          "A",
          "C",
          "B"
        ],
        "answer": "B"
      },
      "write": {
        "prompt": "问店员这个套餐包含沙拉吗。用 この定食 和 付きます。",
        "answers": [
          "この定食にサラダは付きますか。",
          "この定食にはサラダが付きますか。",
          "この定食にサラダが付きますか。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "魚の定食のほうが安いです。鶏肉の定食にはデザートが付きます。",
        "prompt": "哪份带甜点？",
        "options": [
          "两份都有",
          "鸡肉套餐",
          "鱼套餐"
        ],
        "answer": "鸡肉套餐"
      },
      "speak": {
        "prompt": "告诉朋友鱼套餐更便宜，但不带甜点。",
        "model": "魚の定食のほうが安いですが、デザートは付きません。",
        "criteria": "比较价格并说明没有甜点。"
      },
      "read": {
        "source": "お子様ランチにはジュースが付きます。大人のランチは飲み物が別料金です。",
        "prompt": "哪份饮料需另付？",
        "options": [
          "成人餐",
          "都要付",
          "儿童餐"
        ],
        "answer": "成人餐"
      },
      "write": {
        "prompt": "告诉朋友午餐含咖啡。用 ランチ 和「附带」的礼貌说法。",
        "answers": [
          "ランチにはコーヒーが付きます。",
          "ランチにコーヒーが付きます。",
          "ランチにはコーヒーがつきます。"
        ]
      }
    }
  },
  {
    "id": "ja-45-studyspot",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "挑自习地点",
    "goal": "对比拥挤程度和设施，说明偏好。",
    "phrases": [
      [
        "混んでいる",
        "拥挤（こんでいる）"
      ],
      [
        "図書館",
        "图书馆（としょかん）"
      ]
    ],
    "example": "図書館のほうが空いています。 — 图书馆人比较少。",
    "tip": "空いています 在这里表示人少，混んでいます 表示拥挤。把地点换成车站并说明现在的情况。",
    "practice": {
      "listen": {
        "source": "カフェは満席です。図書館には空いている席があります。",
        "prompt": "哪里还有座位？",
        "options": [
          "两处都没有",
          "图书馆",
          "咖啡馆"
        ],
        "answer": "图书馆"
      },
      "speak": {
        "prompt": "问朋友图书馆现在挤不挤。",
        "model": "図書館は今混んでいますか。",
        "criteria": "问当前状态，地点清楚。"
      },
      "read": {
        "source": "自習室Ａにはコンセントがあります。Ｂにはプリンターがあります。Ｃは閉まっています。",
        "prompt": "要给电脑充电去哪间？",
        "options": [
          "C",
          "A",
          "B"
        ],
        "answer": "A"
      },
      "write": {
        "prompt": "告诉同伴咖啡馆更挤。用 カフェ 和 ほう。",
        "answers": [
          "カフェのほうが混んでいます。",
          "カフェの方が混んでいます。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "一階はうるさいです。三階で勉強しましょう。",
        "prompt": "建议去哪层学习？",
        "options": [
          "一楼",
          "三楼",
          "二楼"
        ],
        "answer": "三楼"
      },
      "speak": {
        "prompt": "说自己更喜欢安静的图书馆。",
        "model": "静かなので図書館のほうが好きです。",
        "criteria": "表达偏好和理由。"
      },
      "read": {
        "source": "二階は私語禁止です。グループ学習は一階でお願いします。",
        "prompt": "小组讨论去哪层？",
        "options": [
          "二楼",
          "两层都行",
          "一楼"
        ],
        "answer": "一楼"
      },
      "write": {
        "prompt": "问同伴车站现在挤不挤。用 駅 和 今。",
        "answers": [
          "駅は今混んでいますか。",
          "今駅は混んでいますか。",
          "今、駅は混んでいますか。"
        ]
      }
    }
  },
  {
    "id": "ja-46-hobby",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "交流兴趣和频率",
    "goal": "说出一周做几次，分清习惯和临时计划。",
    "phrases": [
      [
        "週に二回",
        "每周两次（しゅうににかい）"
      ],
      [
        "泳ぐ",
        "游泳（およぐ）"
      ]
    ],
    "example": "週に二回泳ぎます。 — 我每周游两次泳。",
    "tip": "週に 后加次数。三回 读 さんかい，何回 读 なんかい。用自己的爱好回答。",
    "practice": {
      "listen": {
        "source": "月曜日と金曜日に泳ぎます。日曜日は走ります。",
        "prompt": "哪天跑步？",
        "options": [
          "周五",
          "周日",
          "周一"
        ],
        "answer": "周日"
      },
      "speak": {
        "prompt": "告诉同伴你每周游泳三次。",
        "model": "週に三回泳ぎます。",
        "criteria": "说出游泳、每周和三次。"
      },
      "read": {
        "source": "音楽部の練習は毎週火曜と木曜。週末は休みです。",
        "prompt": "每周练几次？",
        "options": [
          "三次",
          "两次",
          "一次"
        ],
        "answer": "两次"
      },
      "write": {
        "prompt": "给同学写你每周跑两次。用 週 和 走る，数字用汉字。",
        "answers": [
          "週に二回走ります。",
          "一週間に二回走ります。",
          "私は週に二回走ります。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "前は毎日やっていました。今は土曜日だけです。",
        "prompt": "现在每周几次？",
        "options": [
          "一次",
          "两次",
          "每天"
        ],
        "answer": "一次"
      },
      "speak": {
        "prompt": "问同伴每周跑几次。",
        "model": "週に何回走りますか。",
        "criteria": "询问频率，限定每周和跑步。"
      },
      "read": {
        "source": "プールの夜の部は月曜と水曜。金曜は午前のみです。",
        "prompt": "哪天只有上午场？",
        "options": [
          "周三",
          "周一",
          "周五"
        ],
        "answer": "周五"
      },
      "write": {
        "prompt": "问朋友每周游几次泳。用 何回 和礼貌问句。",
        "answers": [
          "週に何回泳ぎますか。",
          "一週間に何回泳ぎますか。"
        ]
      }
    }
  },
  {
    "id": "ja-47-club",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "加入社团",
    "goal": "说出想参加的活动，询问能否先体验。",
    "phrases": [
      [
        "参加する",
        "参加（さんかする）"
      ],
      [
        "試す",
        "尝试（ためす）"
      ]
    ],
    "example": "クラブに参加したいです。 — 我想参加这个社团。",
    "tip": "ます 形去掉 ます 接 たいです 表达愿望。参加します 和 見学します 分别变一次。",
    "practice": {
      "listen": {
        "source": "美術部の活動は火曜日です。見学は金曜日にできます。",
        "prompt": "新人哪天能参观？",
        "options": [
          "周五",
          "周二",
          "周日"
        ],
        "answer": "周五"
      },
      "speak": {
        "prompt": "告诉学长你想参观美术社。",
        "model": "美術部を見学したいです。",
        "criteria": "明确想先参观，对象为美术社。"
      },
      "read": {
        "source": "ダンス部は二番教室、美術部は五番教室、音楽部はホールです。",
        "prompt": "音乐社在哪儿？",
        "options": [
          "大厅",
          "二号教室",
          "五号教室"
        ],
        "answer": "大厅"
      },
      "write": {
        "prompt": "给负责人发消息，你想加入音乐社。用 音楽部 和 入りたい。",
        "answers": [
          "音楽部に入りたいです。",
          "私は音楽部に入りたいです。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "初回は無料です。タオルを持ってきてください。マットは要りません。",
        "prompt": "必须自带什么？",
        "options": [
          "毛巾",
          "垫子",
          "两样都要"
        ],
        "answer": "毛巾"
      },
      "speak": {
        "prompt": "问工作人员可以上一次体验课吗。",
        "model": "体験レッスンを受けてもいいですか。",
        "criteria": "询问许可，表达先体验。"
      },
      "read": {
        "source": "体験の申し込みは木曜までに電話で。メールの受付は終了しました。",
        "prompt": "怎么预约体验课？",
        "options": [
          "发邮件",
          "两者都行",
          "打电话"
        ],
        "answer": "打电话"
      },
      "write": {
        "prompt": "给负责人发消息问能否参观舞蹈社。用 ダンス部 和 見学，询问许可。",
        "answers": [
          "ダンス部を見学してもいいですか。",
          "ダンス部の見学をしてもいいですか。",
          "ダンス部を見学しても良いですか。"
        ]
      }
    }
  },
  {
    "id": "ja-48-picnic",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "一起准备野餐",
    "goal": "分清谁带什么，提出分工和邀请。",
    "phrases": [
      [
        "持っていく",
        "带去（もっていく）"
      ],
      [
        "飲み物",
        "饮料（のみもの）"
      ]
    ],
    "example": "飲み物を持っていきます。 — 我来带饮料。",
    "tip": "持っていく 是带去，持ってくる 是带来。站在出发地说自己带去，再以主办人的身份请对方带来。",
    "practice": {
      "listen": {
        "source": "パンは私が持っていきます。果物をお願いできますか。飲み物はミアが持っています。",
        "prompt": "你被请托带什么？",
        "options": [
          "水果",
          "面包",
          "饮料"
        ],
        "answer": "水果"
      },
      "speak": {
        "prompt": "主动告诉朋友你会带水果和水。",
        "model": "果物と水を持っていきます。",
        "criteria": "由自己负责，两样东西齐全。"
      },
      "read": {
        "source": "レオはコップ、アナはお皿、キムは紙ナプキン。",
        "prompt": "谁带盘子？",
        "options": [
          "Leo",
          "Kim",
          "Ana"
        ],
        "answer": "Ana"
      },
      "write": {
        "prompt": "发消息告诉大家你会带面包和水。用 パン 和 持っていく，面包在前。",
        "answers": [
          "パンと水を持っていきます。",
          "パンと水を持って行きます。",
          "私がパンと水を持っていきます。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "コップは足りていますが、お皿がもっと必要です。",
        "prompt": "还缺什么？",
        "options": [
          "盘子",
          "杯子",
          "都有富余"
        ],
        "answer": "盘子"
      },
      "speak": {
        "prompt": "问同伴能否带几个盘子来。",
        "model": "お皿を持ってきてもらえますか。",
        "criteria": "向同伴提出带盘子来的请求。"
      },
      "read": {
        "source": "変更です。氷は不要です。果物を二袋と水を三本お願いします。",
        "prompt": "水需要几瓶？",
        "options": [
          "三瓶",
          "两瓶",
          "零瓶"
        ],
        "answer": "三瓶"
      },
      "write": {
        "prompt": "请同伴带些杯子来。用 コップ 和 持ってきて，请求句。",
        "answers": [
          "コップを持ってきてください。",
          "コップを持ってきてもらえますか。",
          "コップを持って来てください。"
        ]
      }
    }
  },
  {
    "id": "ja-49-trip",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "安排短途出游",
    "goal": "说明打算去哪里、什么时候返回。",
    "phrases": [
      [
        "来週",
        "下周（らいしゅう）"
      ],
      [
        "予定",
        "安排（よてい）"
      ]
    ],
    "example": "来週京都に行く予定です。 — 我打算下周去京都。",
    "tip": "动词原形接 予定です 表示计划，去用 行く，返回用 帰る。试换一个日期。",
    "practice": {
      "listen": {
        "source": "金曜日の朝に出発して、日曜日の夜に帰ります。",
        "prompt": "什么时候回来？",
        "options": [
          "周五早上",
          "周日晚上",
          "周日早上"
        ],
        "answer": "周日晚上"
      },
      "speak": {
        "prompt": "告诉朋友你打算周六去大阪。",
        "model": "土曜日に大阪に行く予定です。",
        "criteria": "计划去大阪，日期为周六。"
      },
      "read": {
        "source": "一日目は湖、二日目はお城、三日目は出発前に市場へ。",
        "prompt": "哪天去城堡？",
        "options": [
          "第二天",
          "第一天",
          "第三天"
        ],
        "answer": "第二天"
      },
      "write": {
        "prompt": "告诉朋友你打算下周去东京。用 東京 和 予定。",
        "answers": [
          "来週東京に行く予定です。",
          "来週、東京に行く予定です。",
          "来週東京へ行く予定です。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "八時に出発する予定でしたが、バスは九時発に変わりました。",
        "prompt": "新的出发时间？",
        "options": [
          "九点",
          "十点",
          "八点"
        ],
        "answer": "九点"
      },
      "speak": {
        "prompt": "问同伴打算什么时候回来。",
        "model": "いつ帰る予定ですか。",
        "criteria": "询问返回时间，语气表明是计划。"
      },
      "read": {
        "source": "日曜は十時にチェックアウト、正午に昼食、帰りの電車は二時発です。",
        "prompt": "回程电车几点开？",
        "options": [
          "十点",
          "十二点",
          "两点"
        ],
        "answer": "两点"
      },
      "write": {
        "prompt": "告诉朋友你打算周一回家。用 月曜日 和 帰る予定。",
        "answers": [
          "月曜日に家に帰る予定です。",
          "月曜日は家に帰る予定です。",
          "月曜日に帰る予定です。"
        ]
      }
    }
  },
  {
    "id": "ja-50-gift",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "合选生日礼物",
    "goal": "弄清收礼人的喜好和预算，提出建议。",
    "phrases": [
      [
        "プレゼント",
        "礼物"
      ],
      [
        "誕生日",
        "生日（たんじょうび）"
      ]
    ],
    "example": "ミアにプレゼントを買いましょう。 — 我们给米娅买礼物吧。",
    "tip": "给谁买用 人に，买什么用 物を。把人换成母亲，物品换成花。",
    "practice": {
      "listen": {
        "source": "サムは音楽が好きですが、このヘッドホンはもう持っています。本にしましょう。",
        "prompt": "最后建议送什么？",
        "options": [
          "书",
          "唱片",
          "耳机"
        ],
        "answer": "书"
      },
      "speak": {
        "prompt": "提议为爸爸买一本书。",
        "model": "父に本を買いましょう。",
        "criteria": "建议采购，收礼人和礼物明确。"
      },
      "read": {
        "source": "予算は二千円。マフラーは千八百円、かばんは二千五百円、時計は三千円です。",
        "prompt": "预算内能买哪样？",
        "options": [
          "围巾",
          "包",
          "手表"
        ],
        "answer": "围巾"
      },
      "write": {
        "prompt": "提议给妈妈买花。用 母 和 買いましょう。",
        "answers": [
          "母に花を買いましょう。",
          "母にお花を買いましょう。",
          "お母さんに花を買いましょう。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "誕生日は月曜日ですが、パーティーは土曜日です。",
        "prompt": "聚会是哪天？",
        "options": [
          "周日",
          "周一",
          "周六"
        ],
        "answer": "周六"
      },
      "speak": {
        "prompt": "问朋友想要什么生日礼物。",
        "model": "誕生日に何が欲しいですか。",
        "criteria": "询问愿望，点明生日。"
      },
      "read": {
        "source": "金曜までにカードに名前を書いてください。プレゼントは木曜に買います。",
        "prompt": "最迟何时签卡片？",
        "options": [
          "周四",
          "周六",
          "周五"
        ],
        "answer": "周五"
      },
      "write": {
        "prompt": "告诉朋友昨天给妹妹买了包。用 昨日、妹 和 かばん。",
        "answers": [
          "昨日妹にかばんを買いました。",
          "昨日、妹にかばんを買いました。",
          "昨日は妹にかばんを買いました。"
        ]
      }
    }
  },
  {
    "id": "ja-51-shift",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "协商换班",
    "goal": "核对原排班和换班后的时间，确认谁接手。",
    "phrases": [
      [
        "シフト",
        "排班 shifuto"
      ],
      [
        "交代する",
        "交换、轮换（こうたいする）"
      ]
    ],
    "example": "シフトを交代できますか。 — 我们能换班吗？",
    "tip": "代わりに 表示代替某人，働けます 表示可以工作。先说能上的班，再说不能上的班。",
    "practice": {
      "listen": {
        "source": "朝のシフトでしたが、今夜働くことになりました。",
        "prompt": "改完后何时上班？",
        "options": [
          "今早",
          "今晚",
          "明早"
        ],
        "answer": "今晚"
      },
      "speak": {
        "prompt": "向同事提出把周六的班换到周日。",
        "model": "土曜日の代わりに日曜日に働けますか。",
        "criteria": "指出原来周六，希望改成周日。"
      },
      "read": {
        "source": "朝はジョー、昼はリン、夜はケンです。",
        "prompt": "谁上夜班？",
        "options": [
          "Lin",
          "Ken",
          "Jo"
        ],
        "answer": "Ken"
      },
      "write": {
        "prompt": "告诉同事你周五能上班。用 働く 的可能形式，礼貌体。",
        "answers": [
          "金曜日は働けます。",
          "金曜日に働けます。",
          "金曜日なら働けます。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "月曜日は代わりに働けますが、火曜日は無理です。",
        "prompt": "哪天可以代班？",
        "options": [
          "两天",
          "周二",
          "周一"
        ],
        "answer": "周一"
      },
      "speak": {
        "prompt": "说明你明天早上不能上班，晚上可以。",
        "model": "明日の朝は働けませんが、夜は働けます。",
        "criteria": "明确明天的两个时段和各自可行性。"
      },
      "read": {
        "source": "変更です。金曜はトムの代わりにエバが入ります。トムは日曜に働きます。",
        "prompt": "周五最终谁上班？",
        "options": [
          "Tom",
          "两人",
          "Eva"
        ],
        "answer": "Eva"
      },
      "write": {
        "prompt": "问同事周二能上班吗。用 火曜日 和礼貌能力问句。",
        "answers": [
          "火曜日は働けますか。",
          "火曜日に働けますか。",
          "火曜日なら働けますか。"
        ]
      }
    }
  },
  {
    "id": "ja-52-deadline",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "商量延期",
    "goal": "辨认截止时间和新的提交安排，礼貌请求延期。",
    "phrases": [
      [
        "締め切り",
        "截止时间（しめきり）"
      ],
      [
        "提出する",
        "提交（ていしゅつする）"
      ]
    ],
    "example": "明日提出してもいいですか。 — 可以明天交吗？",
    "tip": "までに 表示最迟完成时间，まで 表示动作持续到某时。对比五点前提交和工作到五点。",
    "practice": {
      "listen": {
        "source": "締め切りは金曜日から月曜日の正午に変わりました。",
        "prompt": "新的期限是？",
        "options": [
          "周一晚上",
          "周五中午",
          "周一中午"
        ],
        "answer": "周一中午"
      },
      "speak": {
        "prompt": "问老师能否周五提交报告。",
        "model": "金曜日にレポートを提出してもいいですか。",
        "criteria": "征得同意，说明周五和报告。"
      },
      "read": {
        "source": "題名は火曜までに、レポート全体は木曜までに送ってください。",
        "prompt": "完整报告最晚哪天交？",
        "options": [
          "周二",
          "周四",
          "周三"
        ],
        "answer": "周四"
      },
      "write": {
        "prompt": "告诉老师你会在周五前交报告，含周五当天。用 レポート 和 までに。",
        "answers": [
          "金曜日までにレポートを提出します。",
          "レポートを金曜日までに提出します。",
          "金曜日までにレポートを出します。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "下書きは今夜送ってください。完成版は来週で大丈夫です。",
        "prompt": "今晚要交哪份？",
        "options": [
          "草稿",
          "终稿",
          "两份"
        ],
        "answer": "草稿"
      },
      "speak": {
        "prompt": "说明今晚不能提交，请求改到明天早上。",
        "model": "今夜は提出できません。明日の朝でもいいですか。",
        "criteria": "说明今晚不行并征询明早是否可行。"
      },
      "read": {
        "source": "窓口は五時までです。オンラインの受付は今夜八時までです。",
        "prompt": "线上最晚几点提交？",
        "options": [
          "六点",
          "五点",
          "八点"
        ],
        "answer": "八点"
      },
      "write": {
        "prompt": "问老师可否周一交草稿。用 下書き 和许可句式。",
        "answers": [
          "月曜日に下書きを提出してもいいですか。",
          "下書きを月曜日に提出してもいいですか。",
          "月曜日に下書きを出してもいいですか。"
        ]
      }
    }
  },
  {
    "id": "ja-53-address",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "纠正送货地址",
    "goal": "区分旧地址和新地址，确认楼层及房号。",
    "phrases": [
      [
        "住所",
        "地址（じゅうしょ）"
      ],
      [
        "階",
        "楼层（かい）"
      ]
    ],
    "example": "住所が変わりました。 — 地址变了。",
    "tip": "楼层用 階，房间用 号室。三階 读 さんがい，三号室 读 さんごうしつ。换一个数字再说。",
    "practice": {
      "listen": {
        "source": "五十号室ではなく、十五号室です。建物は銀行の隣です。",
        "prompt": "正确房号是多少？",
        "options": [
          "15",
          "5",
          "50"
        ],
        "answer": "15"
      },
      "speak": {
        "prompt": "向快递员说明你在二楼，不在一楼。",
        "model": "一階ではなく、二階にいます。",
        "criteria": "给出正确楼层并排除错误楼层。"
      },
      "read": {
        "source": "旧住所は公園通り十四番地、新住所は公園通り四十番地。通用口をご利用ください。",
        "prompt": "新地址门牌号是？",
        "options": [
          "14",
          "4",
          "40"
        ],
        "answer": "40"
      },
      "write": {
        "prompt": "告诉快递员你在三楼。用 三階 和 います。",
        "answers": [
          "三階にいます。",
          "私は三階にいます。",
          "今三階にいます。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "部屋番号は合っていますが、建物はＤ棟ではなくＢ棟です。",
        "prompt": "要送到哪栋？",
        "options": [
          "两栋都送",
          "B",
          "D"
        ],
        "answer": "B"
      },
      "speak": {
        "prompt": "请对方再确认一次地址。",
        "model": "住所をもう一度確認してください。",
        "criteria": "礼貌请对方重新核实地址。"
      },
      "read": {
        "source": "箱は六号室へ、手紙は九号室へ届けてください。",
        "prompt": "信送到几号房？",
        "options": [
          "两个房间",
          "9",
          "6"
        ],
        "answer": "9"
      },
      "write": {
        "prompt": "告诉快递员你在八号房。房号用汉字，句尾用礼貌体。",
        "answers": [
          "八号室にいます。",
          "私は八号室にいます。",
          "今八号室にいます。"
        ]
      }
    }
  },
  {
    "id": "ja-54-orderfix",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "纠正错单",
    "goal": "对照订单和实物，指出差错并要求更换。",
    "phrases": [
      [
        "注文する",
        "点餐、下单（ちゅうもんする）"
      ],
      [
        "の代わりに",
        "代替（のかわりに）"
      ]
    ],
    "example": "注文したのはコーヒーではなく、お茶です。 — 我点的是茶，不是咖啡。",
    "tip": "注文したのは 后面说明原来点的东西。ではなく 先排除错误项，再报正确项。换成两种果汁。",
    "practice": {
      "listen": {
        "source": "サンドイッチを二つ注文しましたが、一つしか来ていません。",
        "prompt": "还缺几份？",
        "options": [
          "三份",
          "两份",
          "一份"
        ],
        "answer": "一份"
      },
      "speak": {
        "prompt": "向服务员说明点了汤却收到沙拉。",
        "model": "スープを注文しましたが、サラダが来ました。",
        "criteria": "说清原订单和实收，方向不能颠倒。"
      },
      "read": {
        "source": "レシートはお茶一杯とコーヒー二杯。トレーにはお茶とコーヒーが一杯ずつ。",
        "prompt": "缺哪种饮料？",
        "options": [
          "都不缺",
          "茶",
          "咖啡"
        ],
        "answer": "咖啡"
      },
      "write": {
        "prompt": "给店员留言，你点了两杯茶。用 お茶 和 二杯。",
        "answers": [
          "お茶を二杯注文しました。",
          "お茶を二杯頼みました。",
          "二杯のお茶を注文しました。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "冷たい牛乳を頼みましたが、これは温かいです。交換できますか。",
        "prompt": "原来想要什么？",
        "options": [
          "热牛奶",
          "冷牛奶",
          "热茶"
        ],
        "answer": "冷牛奶"
      },
      "speak": {
        "prompt": "向店员说明想要冷饮，请换掉热饮。",
        "model": "冷たい飲み物を頼みました。この温かい飲み物を交換してください。",
        "criteria": "冷热差别明确，并提出更换。"
      },
      "read": {
        "source": "スープはすぐ交換できます。サンドイッチは十分かかります。",
        "prompt": "什么能马上换？",
        "options": [
          "三明治",
          "两样",
          "汤"
        ],
        "answer": "汤"
      },
      "write": {
        "prompt": "请店员把咖啡换成茶。用 コーヒー、お茶 和礼貌请求句。",
        "answers": [
          "コーヒーをお茶に替えてください。",
          "コーヒーをお茶に替えて下さい。",
          "コーヒーをお茶に変えてください。"
        ]
      }
    }
  },
  {
    "id": "ja-55-recap",
    "lang": "ja",
    "level": "入门",
    "license": "原创 · MIT",
    "title": "向缺席的朋友转述安排",
    "goal": "整合多次更改，向第三人转述最终约定。",
    "phrases": [
      [
        "最終的に",
        "最终（さいしゅうてきに）"
      ],
      [
        "決める",
        "决定（きめる）"
      ]
    ],
    "example": "正午に会うことにしました。 — 我们决定中午见。",
    "tip": "动词原形接 ことにしました 表示作了决定。把见面换成步行前往。",
    "practice": {
      "listen": {
        "source": "最初は公園にしましたが、雨が降ってきたので駅で会うことにしました。",
        "prompt": "最后在哪儿见？",
        "options": [
          "公园",
          "家里",
          "车站"
        ],
        "answer": "车站"
      },
      "speak": {
        "prompt": "告诉没来开会的朋友，你们决定明天在图书馆见。",
        "model": "明日図書館で会うことにしました。",
        "criteria": "转述已定安排，时间和地点都清楚。"
      },
      "read": {
        "source": "ジョー：十時はどう？ リー：早すぎるよ。ジョー：じゃあ十一時は？ リー：うん、またね。",
        "prompt": "双方最后同意几点？",
        "options": [
          "十点",
          "还没定",
          "十一点"
        ],
        "answer": "十一点"
      },
      "write": {
        "prompt": "告诉朋友你们决定坐公交车去。用 バス 和 ことにしました。",
        "answers": [
          "バスで行くことにしました。",
          "私たちはバスで行くことにしました。"
        ]
      }
    },
    "retest": {
      "listen": {
        "source": "旅行は中止していません。天気のため、土曜日から月曜日に変更しました。",
        "prompt": "旅行最终怎样安排？",
        "options": [
          "仍周六",
          "改周一",
          "取消"
        ],
        "answer": "改周一"
      },
      "speak": {
        "prompt": "告诉同伴活动没有取消，只是改到室内。",
        "model": "イベントは中止していません。室内に変更しました。",
        "criteria": "明确仍举办，改到室内。"
      },
      "read": {
        "source": "最終決定：アナは昼食、ベンは切符、キムは地図の送信を担当します。昨日のリストは使いません。",
        "prompt": "谁负责地图？",
        "options": [
          "Kim",
          "Ben",
          "Ana"
        ],
        "answer": "Kim"
      },
      "write": {
        "prompt": "告诉朋友你们决定步行去。用 歩いて 和 ことにしました。",
        "answers": [
          "歩いて行くことにしました。",
          "私たちは歩いて行くことにしました。",
          "歩いていくことにしました。"
        ]
      }
    }
  }
];
if (typeof module !== "undefined") module.exports = LESSONS;
