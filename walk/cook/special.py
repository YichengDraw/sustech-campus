import json
from pathlib import Path
cache=Path("bake")
data=json.loads((cache/"shapes.json").read_text())
with (cache/"special.txt").open('w') as f:
    for i,m in enumerate(data['mats']):
        name=m['name'].lower()
        for typ,terms in [('w',['幕墙与窗格','generic facade','通用窗格','校园表皮']),('g',['glazing','transom','glazed','蓝灰窗','深色窗','落地窗','深蓝玻璃','建筑门窗','深色幕墙','sunglass','窗面','窗片','bottle glass','窗玻','curtainwall']),('r',['铝板','steel','铝格','包边金属'])]:
            if any(t in name for t in terms):
                print(typ,i,file=f)
                break

# The full scene includes legacy skyline proxies for several complexes.
# Their closed shells obstruct the near model's doors and must not be baked as walls.
import re
def distant(o):
    if o.get('preview'):return True
    names='/'.join(o['path'])
    return bool(re.search(r'silhouette|[a-zA-Z]Far-(?:shape|block)|-shape-outline-|远处轮廓|人文 · 远景|远景门厅|远景头部|远景体羽|列车远景|林荫道远景|栏栅远景|庭树远景|Lynn distant|horizon|Center longview|(?:办公楼|二教和检测) · 远景|医学院 · [^/]*远景|楼 · 简模|公寓 · 远处建筑',names))
def carved(o):
    # A face straddling the ground can have its centroid underground. Keep
    # the whole entrance slab, as well as the second level below the bridge.
    if any('南科一路下穿步道' in part for part in o['path']):return 2
    if any(data['mats'][i]['name'] in ('二号门 · 横纹砂岩', '东门洞石板') for i in o['materials']):return 2
    return any(data['mats'][i]['name']=='浅色花岗岩' for i in o['materials']) and '校名石与校训' in o['path']
(cache/'carved.raw').write_bytes(bytes(int(carved(o)) for o in data['objects']))
(cache/'proxies.raw').write_bytes(bytes(int(distant(o)) for o in data['objects']))
def focal(o):
    if re.search(r'\bblur-ao\b|/contact$|/ ao$', '/'.join(o['path']),re.I):return 1
    if '正门' in '/'.join(o['path']) and not any(data['mats'][i].get('map')for i in o['materials']):return 2
    for i in o['materials']:
        m=data['mats'][i]
        if m['name'] in ('二号门 · 蓝黑烤漆', '东门深青烤漆'):return 2
        if m['name']=='ink' and '一号门 · 入口' in o['path']:
            shape=data['shapes'][o['mesh']]
            if (shape['i'] or shape['p'])[1]>6000:return 2
        if m['transparent'] and not m.get('map') and m['type']=='MeshBasicMaterial' and not m['name']:
            return 1
        if re.search(r'校训橙|校徽|校名|题字|楼名|馆名|铭牌|中文名|立体字|金属字|膨胀字|字牌|题名|立字|字标|letters',m['name']) and not m.get('map'):
            return 2
    group='/'.join(o['path'])
    if '树盘 · 枯叶和苔痕' in group:return 1
    if re.search(r'榕树草坪 · 护索|校训石|校徽|馆名|门牌|题字|楼名|铭文|立体字|标识符|招牌|[Ll]etter|[Ll]ogo',group) and not any(data['mats'][i].get('map') for i in o['materials']):
        return 2
    return 0
(cache/'focus.flag').write_bytes(bytes(focal(o) for o in data['objects']))
(cache/'wings.raw').write_bytes(bytes({'center':1,'library':2}.get(o['district'],0)for o in data['objects']))
(cache/'doors.raw').write_bytes(bytes(int(bool(re.search('(?:一丹|琳恩)图书馆正门','/'.join(o['path'])))) for o in data['objects']))
# Keep the exposed faces of the street podium with its towers. It is on
# the opposite bank and may be outside the 86 metre pedestrian sight search.
def street(o):
    label=o['path'][-1] if o['path'] else ''
    if '学苑大道 · 楼群与窗内光影' in label:return 1
    if '学苑大道 · 水平构件与竖框' in label:return 2
    return 0
(cache/'urban.raw').write_bytes(bytes(street(o) for o in data['objects']))
