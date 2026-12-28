import {spawn,landmarkGroup} from '../../src/base.js';
import {Batch} from '../../src/geom.js';
import {cx,cz,floorPt} from './axis.js';
import {walkway} from './walkway.js';
import {columns} from './columns.js';
import {landscape} from './landscape.js';
import {ceremony} from './ceremony.js';
import {checkpoints} from './checkpoints.js';

export function principal(parent){
 const main=new Batch('主校门 · 门柱与铺装');
 const details=new Batch('主校门 · 访客窗口和人行闸机');
 const group=landmarkGroup(main.group,cx,cz,573);
 group.add(landmarkGroup(details.group,cx,cz,278));parent.add(group);
 walkway(group);
 landscape(details);
 const holiday=columns(main),event=ceremony(group);
 checkpoints(details,holiday,event);
 spawn('主校门',...floorPt(.27,21.65,1.676),...floorPt(0,0,3.438),'校门',{aliases:['主门','南门','南方科技大学主校门'],desc:'经二号桥直达未来广场。左右门柱分别饰有火炬和竖排校名，值班室在旁边。'});
 main.flush();details.flush()
}
