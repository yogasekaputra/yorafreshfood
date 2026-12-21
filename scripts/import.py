"""python scripts/import.py path/to/master.xlsx (requires openpyxl)"""
import json, sys, openpyxl
from pathlib import Path

book=openpyxl.load_workbook(sys.argv[1], data_only=True)
def rows(sheet):
    return [r for r in book[sheet].values if str(r[0]).split('.')[0].isdigit()]

titles="""Nila Fillet Marinasi|Salmon Portion 1 kg|Udang Api-api 1 kg|Udang Vaname 90–100|Cumi Besar|Kakap Merah|Kerang Bambu 1 kg|Teri Nasi Basah|Nila Bersih|Udang Vaname Super Jumbo|Chuka Idako 250 g|Udang Vaname 60–80|Baby Gurita|Aneka Potongan Ayam|Selar Ekor Kuning|Tuna Fillet Portion|Cumi Kecil|Aneka Daging Sapi|Salmon Belly Scrap 250 g|Cumi Semi Jumbo|Bawal Hitam|Udang Laut|Udang Vaname Jumbo|Kepala Kakap Merah|Ice Gel Thermafreeze|Sotong Balakutak|Udang Vaname Aneka Ukuran|Kembung Banjar|Salmon Fillet & Potongan|Lele Bumbu Kuning|Shishamo|Bakso Sapi|Aneka Potongan Salmon|Teri Nasi Tawar|Kepiting Hijau Hidup|Udang Vaname Semi Jumbo|Belut Sawah Fillet|Telur Kakap|Rahang Salmon 250 g|Teri Nasi Asin|Dori Fillet|Aneka Cumi|Salmon Cube 250 g|Kulit Salmon 250 g|Udang Vaname|Kakap Putih Fillet|Gabus Potong|Cumi Sedang|Kepala Salmon|Etalase khusus|Bawal Putih|Baby Tuna Utuh""".split('|')
groups={'Udang':[2,3,9,11,21,22,26,35,44],'Salmon':[1,18,28,32,38,42,43,48],'Cumi & gurita':[4,10,12,16,19,25,41,47],'Kerang & kepiting':[6,34],'Ayam & sapi':[13,17,31],'Pelengkap':[24]}
items=rows('content')
assert [int(x[0]) for x in items]==[45014869815, 43856736194, 42313479597, 29978044232, 29928039329, 29778046554, 29735078348, 29529025788, 29528806485, 29440061849, 29178046368, 29078044417, 29077102987, 28987603803, 28928034892, 28877103543, 28828046720, 28787112805, 28778038847, 28578044091, 28578034998, 28524888424, 28180465429, 28178043842, 28130125532, 28128050386, 27978044411, 27928043623, 27877979817, 27734366860, 27680339975, 27636835799, 26977098729, 26885375482, 26828050145, 26828039596, 26728877848, 26585085811, 26578050228, 26489451928, 26378034921, 26224888766, 25792071576, 25492100600, 25341759051, 25197672660, 24642860142, 24592101788, 24442100687, 24393143625, 24392092526, 24246231296], 'Periksa pemetaan judul dan kategori jika produk atau urutan berubah'
sales=rows('Sheet1')
assert {(int(x[2]),int(x[6])) for x in sales}=={(int(x[2]),int(x[6])) for x in rows('Informasi Dasar')}
products=[]
for i,r in enumerate(items):
    variants=[dict(id=int(v[2]),label=v[3] or 'Standar',price=int(v[6]),available=float(v[8])>0) for v in sales if int(v[0])==int(r[0])]
    assert variants
    products.append(dict(id=int(r[0]),title=titles[i],original=r[2],category=next((k for k,v in groups.items() if i in v),'Ikan'),private=i==49,variants=sorted(variants,key=lambda v:(not v['available'],v['price']))))
assert sum(len(p['variants']) for p in products)==len(sales)
Path('src/master.json').write_text(json.dumps(products,ensure_ascii=False,indent=2)+'\n')
