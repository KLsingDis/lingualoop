#!/usr/bin/env python3
"""把多列 CSV 转成导入格式：单词,意思。用法: convert.py in.csv out.csv 单词列 意思列"""
import csv, sys
src, dst, wi, mi = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
with open(src, newline='', encoding='utf-8-sig') as f, open(dst, 'w', newline='', encoding='utf-8') as g:
    w = csv.writer(g); n = 0
    for row in csv.reader(f):
        if len(row) > max(wi, mi) and row[wi].strip() and row[mi].strip():
            w.writerow([row[wi].strip(), row[mi].strip()]); n += 1
print(f'{n} rows -> {dst}')
