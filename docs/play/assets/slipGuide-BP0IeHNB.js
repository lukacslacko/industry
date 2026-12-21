const q=(e,t)=>t>0?e.first-6.3:e.last+6.3,be=(e,t,a,n)=>{const o=t+n*a/2,s=t-n*a/2;return(o-q(e,n))*n>1e-6&&(n>0?s<=e.last+4.8:s>=e.first-4.8)};function me(e,t,a,n){const o=(q(e,n)-t)*n-a/2;return o<-1e-6?1/0:Math.max(0,o)}const R={step:2.8},J=(e,t=.1)=>R.step+e+t,$=J(.3),L=2*$,W=2*L,ee=W+10.4,ke=J(1.11,.35),ve=1.05,v=11.6,A=12.4,O=(v+A)/2,ye=46,te=106,ae=50.5,B=70,Te=15,Se=te-O,Ae=1.2,xe=2.4,Pe=1/60,Ce=3.8,Ee=3.75,Me=e=>.015+.0015*e+.001*e*e,Re=(e,t)=>e===1?.165/(1+2.1*t+12*t*t):.31*Math.max(0,e-1),We=B+v/2+5.5,Ie=ae-A-O,ne=(e,t,a)=>Math.min(a,Math.max(t,e)),f=(29.5**2+9**2)/18,k=-22;function G(e,t){const a=Math.acos(1-Math.abs(t)/(2*f));return{start:e,offset:t,arc:a*f,length:2*f*Math.sin(a)}}const Y=G(0,-18),b=G(k,L),oe=Y.arc*2,j=125,Le=208,Oe=24,N=167,Be=188,Ge=198,se=232,Fe=se+15,V=G(0,10.4),ze=151,Ue=14.6,De=39,He=22,je=18,Ne=26,Ke=k+b.length,re=b.length-2*b.arc,K={north:{sign:-1,bypass:28,freight:104,fast:160},south:{sign:1,bypass:78,freight:137,fast:193}},ie=b.length,Xe=V.length,I=2*b.arc-ie;function he(e,t,a){if(t==="one"||t==="two")return{x:(t==="one"?ee:W)+a,z:e,yaw:0};const n=e+re,{sign:o,bypass:s,freight:i,fast:r}=n<0?K.north:K.south,l=Math.abs(n),d=t==="loop"?s:i;let h=t==="loop"?0:L;if(l<=d)return{x:h+a,z:n,yaw:0};const c=t==="main"&&l>=r+I,g=c?r:d;c&&(h=W);const p=w(l-g-(c?I:0)+(c?0:k),c?"grainCurve":"three",a);return{x:h+p.x,z:o*(g+p.z-(c?0:k)),yaw:o*p.yaw}}const qe=e=>e+Math.sign(e)*I,Je=e=>e.job==="inbound"||e.job==="roundtrip"&&!e.returning,le=e=>e.job==="outbound"||e.job==="roundtrip"&&e.returning;function w(e,t=!0,a=0){if(typeof t=="string"&&t!=="oil"&&t!=="three"&&t!=="grainCurve"&&t!=="grain")return he(e,t,a);if(t==="oil"&&e>j||t==="grain"&&e>N){const c=t==="grain"?N:j,g=w(c),p=w(e-c,t==="grain"?"grainCurve":!0,a);return{x:g.x+p.x,z:g.z+p.z,yaw:p.yaw}}let n=0,o=e,s=0;const{start:i,offset:r,arc:l,length:d}=t==="three"?b:t==="grainCurve"?V:Y,h=e-i;if(t&&h>0)if(h>=2*l)n=r,o=i+d+h-2*l;else{const c=h>l,g=(c?2*l-h:h)/f,p=Math.sign(r)*f*(1-Math.cos(g)),u=f*Math.sin(g);n=c?r-p:p,o=i+(c?d-u:u),s=Math.sign(r)*g}return{x:n+a*Math.cos(s),z:o-a*Math.sin(s),yaw:s}}function ce(e){const t=e==="three"?k:0,a=e===!0?-1:1,n=d=>w(t+d,e,-a*R.step);let o=0,s=oe;for(let d=0;d<36;d++){const h=(o+s)/2;n(h).x*a<R.step?o=h:s=h}const{x:i,z:r,yaw:l}=n(s);return{x:i,z:r,yaw:l/2,straight:r-t,curved:s}}const Ye=ce(!0);function Ve(e,t,a){const n=w(e-a,t),o=w(e+a,t);return{x:(n.x+o.x)/2,z:(n.z+o.z)/2,yaw:Math.atan2(o.x-n.x,o.z-n.z)}}const Qe=3.35,de=w(B).z,Q=B+8.3,_e=w(Q).z,Ze=Q+.5+v/2,$e=-14.68,et=e=>de+(e?13.6:-6.211),tt=-84,at=36,nt=34,ot=e=>e.job==="collection"||le(e)||e.job==="grain",pe=e=>e.coupled?O+A/2+(e.paired?A:0):v/2,st=e=>({low:e.s-v/2,high:e.s+pe(e)});function S(e,t){let a=Math.imul(e,522133279)^Math.imul(t,1991066923);return a=Math.imul(a^a>>>16,73244475),a=Math.imul(a^a>>>16,73244475),((a^a>>>16)>>>0)/4294967296}function X(e){return e=ne(e,0,1),e*e*(3-2*e)}function rt(e,t){const a=Math.floor(e),n=Math.floor(t),o=X(e-a),s=X(t-n),i=S(a,n)*(1-o)+S(a+1,n)*o;return i+(S(a,n+1)*(1-o)+S(a+1,n+1)*o-i)*s}const it=[13457204,11947050,14051910,10306610,11028517,14317892],ht=[2651055,4356214,5010830,4876670,2975640,3961704],lt=[1341877,3307619,12339766,2972281,12679979,6720170],ct=[2262135,5997980,9191985,13214811,5336128,3625828],dt=[14109474,4092035,14933442,8213802,5997722,5076314];function M(e,t,a){const n=Math.cos(e.yaw),o=Math.sin(e.yaw);return{x:e.x+t*n+a*o,z:e.z+a*n-t*o}}const ge=1.78,we=3.37;function pt(e,t,a,n){const o=M(e,t*ge,we),s=a.x-o.x,i=a.z-o.z,r=(h,c,g,p)=>{const u=Math.cos(h.yaw),y=Math.sin(h.yaw),F=o.x-h.x,z=o.z-h.z;let x=0,T=1;function U(P,C,E){if(Math.abs(C)<1e-8)return Math.abs(P)<=E;const D=(-E-P)/C,H=(E-P)/C;return x=Math.max(x,Math.min(D,H)),T=Math.min(T,Math.max(D,H)),x<=T}return U(F*u-z*y,s*u-i*y,c)&&U(F*y+z*u,s*y+i*u,g)&&3.1+((n?1.53:2.22)-3.1)*T<=p},d=r({...M(e,0,3.14),yaw:e.yaw},1.44,1.48,4.2)||r({...M(e,0,-1.55),yaw:e.yaw},.84,3.3,2.55)?"Cab blocks view":Math.hypot(s,i)>110?"Too far from cab":"";return{intersects:r,blocked:d,eye:o}}function gt(e,t,a,n){const o=Math.atan2(e.x-t.x,e.z-t.z);return{yaw:o,side:Math.cos(o-n)>0?a:-a}}const m={slow:{key:"1",away:!1,speed:"slow"},approach:{key:"2",away:!1,speed:"normal"},fast:{key:"3",away:!1,speed:"fast"},awaySlow:{key:"4",away:!0,speed:"slow"},away:{key:"5",away:!0,speed:"normal"},awayFast:{key:"6",away:!0,speed:"fast"},stop:{key:"Space",away:!1,speed:"stop"}},_=Object.keys(m),Z=e=>e==="stop"?"Space":"Digit"+m[e].key,wt=e=>_.find(t=>Z(t)===e);function ue(e){const{away:t,speed:a}=m[e];return e==="stop"?"Stop":(t?"Away":"Toward")+" · "+a}function ut(e,t,a){if(e==="stop")return"stop";const n=t!==a;return e==="slow"?n?"awaySlow":"slow":e==="fast"?n?"awayFast":"fast":n?"away":"approach"}function ft(e,t){return m[e].away?t===1?-1:1:t}function bt(e,t){return(t.x-e.x)*Math.sin(e.yaw)+(t.z-e.z)*Math.cos(e.yaw)>=0?1:-1}const mt={slow:.32,normal:1.65,fast:4.12,stop:0};function kt(e,t){if(e==="stop")return{x:.147,y:.614,tilt:0};const{speed:a,away:n}=m[e],o=a==="fast",s=a==="slow",i=s?-.318:o?.276:0,r=t*(s?2.75:o?5.3:3.95);if(n)return{x:.3+.218*Math.sin(r),y:i,tilt:.46};const l=o||s?.168:.238;return{x:.38+l*Math.cos(r),y:i+l*Math.sin(r),tilt:0}}function vt(e){return _.map(t=>{const{key:a,speed:n}=m[t],o=e==="yard"?'data-act="signal:'+t+'"':'data-key="'+Z(t)+'"',s=ue(t);return(t==="slow"?"<span>Toward</span>":t==="awaySlow"?"<span>Away</span>":"")+"<button "+o+' title="'+s+'" aria-label="'+s+" ("+a+')"'+(t==="stop"?' class="stopKey"':"")+">"+a+" · "+n[0].toUpperCase()+n.slice(1)+"</button>"}).join("")}const yt=`# Yard rulebook

Edition 26 · Orders 07–14 and open shifts. These rules apply only to the game. The yard editor sections cover custom layouts and station services.

## Station and timetable

Press O for the order, live plan and passenger timetable. With the shed on the left, the station is at the top and the works lead curves down. Green shows the current route.

Count from the station building. Through tracks 1 and 2 flank the island. Trains keep right, towards the shed end on 1 and towards the road end on 2. Receive and assemble freight on 3. Use 4 for staging, shunting and running around a train on 3. Crossovers at both ends connect the freight tracks to the main lines.

A passenger train is due on 2 at 0:32 on the shift clock, then on 1 at 1:32. Trains alternate every minute and stop for nine seconds. If a passenger train is already running, the station holds the electric freight until it clears. Later passenger trains wait for the reserved freight movement. You only operate the works crossing.

## Movement signals

Read the head facing you on the right in your direction of travel. Ignore the back of a head. An arrow points to the track the head governs. Any left-side exception must have an arrow.

Red above means stop. White below permits the ordered shunt up to the next limit. A dark head gives no permission. R calls the station when stopped. Check the route before moving.

J and J3 guard the points from the neck. Coming back, use T4 on track 4, T3 on track 3 and W on the works lead. From the industries, ignore T4 even when you can see its white light. D faces departures from the shed. S guards entry to the shed.

Place each signal on its own approach, clear of the switch and visible before the first shared rails. Never put a head where two routes could claim it. Use a track arrow between adjacent lines.

## Points and stopping

Vertical white bar means straight when viewed along the rails. Horizontal means diverging. The lantern turns a quarter turn. Wait until it settles. At I1 and I2 the weight swings towards the branch for diverging, with red uppermost. For straight, the lever leans the other way with white uppermost. The paint line stays fixed along the handle. V shows the blades, crossing nose and cab. The station sets both ends of the crossover to track 3.

The low white–black–white bar between the tracks marks where their loading gauges separate. When parking a wagon on either route, leave the nearest buffer beyond the bar. A local lever can unlock earlier, once the last axle has cleared the switch. Station routes still require a stop and a call.

Keep the leading buffers short of a closed route. To reverse, draw the last wagon clear of the points and stop before S. Call with R. Clear J in 07 and 10, or J3 in 08, 11, 12, 13 and 14. A longer train needs more room. The distance prompt suggests a stopping place.

W marks the warehouse door, L the oil pump, F the timber crane and M the grain spout. B17, T21, G32 and H43 identify wagons. A floating gold arrow marks a walking destination. Q faces it.

## Speed and scoring

The 15 board gives the yard speed in km/h. Guide shows a suggested speed for the move. You control the throttle and brakes. A change in the guide speed does not slow the train.

Use W and S to change power. Notch 1 gives a crawl. With power at zero and the brakes released, the train coasts. At 10 km/h it loses about 1 km/h in ten seconds on level track. Drag the red lever or use [ and ] to change braking by 20 percentage points. Space requests full brake. W releases the service brake and adds power. The percentage shows the handle setting. The red bar and cab needle show actual cylinder pressure. With the diesel alone, full application takes about 1.4 seconds and release takes 1.9. With two wagons allow 2.2 and 3.1 seconds. Brake early and watch the gauge. Use X to reverse at rest.

Each job starts at 100. Passing a red movement signal costs 30 points. Entering an unprotected crossing costs 40. Hitting the shut works gate costs 50. The leading buffers count, even at a crawl. After an emergency stop press X, ease back clear with W, brake and correct the route.

Buffer contact or a forced stop above 3 km/h also costs two points for each excess km/h, with the total rounded up. Speed alone costs nothing. Press O at the end for incidents and score.

## Road crossing and works gate

The red-edged cross marks the road. Flashing red lamps stop road traffic. Dark lamps release it. The works lead and tracks 1–4 share one road crossing. A request at W or a station route stops traffic outside all five tracks. A bus, car or lorry past a stop line continues clear. W and the station still control their own rail movements. Releasing W does not reopen the road during a station hold.

Look for the white X below the rail lights. Upper red means stop while the road is open or clearing. Lower green means traffic is held and the crossing is clear. Check the gate and your route separately.

Keep the leading buffers short of the crossing until the rail light is green. The flagman can operate either cabinet while the train rolls. On the way out you can walk to the cabinet straight away or board and draw up short of the gate first. Press E at the approach cabinet marked W. Wait for green, then walk to the yellow handwheel on the gatepost. Press E once to open both leaves. From the works side you can also open the gate first. The road stays open until you use the cabinet. Check for green before crossing. In 08, 12, 13 and 14 call for the neck with R before passing signal W.

Entering the works in 07, 10, 11 and 14, wait for the last buffer to clear the road. Press E at the far cabinet to release traffic. If the diesel still straddles the gate, move it clear. Press E at the wheel to shut the gate.

Leaving in 08, 12, 13 and 14, wait for the last wagon to clear the road. Press T for the flagman and G to step down at up to 3 km/h. Use E at the station-side cabinet to release traffic. Stop and brake to close the gate at its wheel. You can close the gate first. From the stopped diesel, K assigns both jobs.

## One flag, two directions

One yellow flag shows direction and speed. Hold the handrail with the inside hand. Circle the upright flag to bring the locomotive towards the flagman. Sweep it sideways with the staff tilted to send the locomotive away. Watch the flag height and rhythm. Low and deliberate means slow, shoulder level means normal, and high and quick means fast. A steady flag overhead always means stop.

Watch for the first flag beside the standing wagon. After coupling, the signaller normally rides the far wagon, facing the direction of travel. Press F in the cab and hold A or D to lean out on that side. At F, W and L a raised flag means the load is in position. At M check the hatch number. On the return, Stop at Road means the last buffers are clear. Watch again for Stop at J3. A flag grants no route authority.

## Working as a pair

T switches between the driver and flagman at any time, including in motion or during a walk. Both keep their positions. The train keeps its power and brake settings until the next command. A and D follow the cab view. Press the opposite key to come back to the desk. Release and press again to cross the cab.

Stop with power off and at least 50% brake to leave the cab, work couplings or operate gates. Press G to board or leave the cab. Either crew member can use Q to face the next task, walk there and press E within reach. Couple before releasing the brake. Secure before detaching. K assigns the indicated wagon work, local lever, return crossing or electric handover to the flagman. T takes over the walk.

Every wagon and locomotive has four corner steps. As flagman, press G to board a clear step or step down. You can do either at up to 3 km/h with room to land. The train keeps rolling. As driver, press U to send the flagman around the stopped train to the opposite step. Leave room beyond the buffers and wait for the walk to finish.

As flagman, signal from a step or on foot with the driver in the cab. Use 1, 2, 3 for slow, normal or fast towards you and 4, 5, 6 for the same speeds away. Space means stop. The driver brakes to a stand before reversing. W and S on a step signal normal or slow in the current direction. F looks between the driver and the track. On foot, WASD walks.

U sends the driver to the other window. Stay in view and within 110 m. A wagon on a curve can hide you even on the same side. If the driver loses sight, the driver brakes and a message identifies the obstruction. Move into view or change windows. When you see In sight, give a fresh signal.

## Warehouse and shed

In 07 align B17’s side door with the yellow marks at W. Secure the boxcar, detach and pull clear. In 08 collect B17 with its door closed. On track 3 join it to T21, secure the pair and withdraw.

Check the window beside either yellow handwheel on the diesel or wagon. Red and white stripes mean the handbrake is applied. A black window means it is released. P toggles the diesel handbrake when stopped. In 09 walk to the yellow chain beside the doors and press E to open them. Board and press Y for the battery and again for the starter. Wait for air, then release P. Move B17 into the staging area on track 4. Stay clear of the road. Detach and return fully inside the shed. Set P, stop the diesel with Y and press Y again to isolate. Climb down and press E at the chain to close the shed.

## Oil depot L

In 10 take T21 from track 4 via the neck. Open the works gate and cross. Stop clear of the gate and short of I1. Release traffic, close the gate, then set I1 with E at the lever or send the flagman with K. Wait for the horizontal bar before pushing onto the branch.

Centre T21 between the yellow marks at L. If you pass them, stop and ease back. Secure T21, detach, pull clear and stop. Use C to watch the crew transfer 24 t of vegetable oil and stow the hose.

## Freight on track 3 and timber yard F

The electric waits for the crew. Either member can walk to the fittings and press E. Clear the departing stock before the last action. K delegates both actions.

In 11 board the diesel and call with R. Use C to watch track 3. Set B17’s brake and detach the electric. Once it leaves, couple the diesel to B17 and draw both wagons clear of J3. Call for the works lead. Protect the crossing and open the gate. Push through, release the road and close the gate.

Leave I1 straight. Follow the flag on G32 to the crane at F. Secure G32 and split it from B17. Wait for the signaller to walk back to B17. Pull B17 to the door at W, secure it, detach and pull clear.

In 12 collect B17 at W and push up to G32 at F. K sends the signaller to couple and release G32’s brake. Walk to the cabinet or board and draw up. Hold the road, open the gate and call for the neck. Draw both wagons out. Close the gate, reopen the road, clear J3 and request track 3.

Fit the entire train between T3 and the road with room for the electric. Secure the pair and detach. Pull the diesel clear of J3. Stop and call with R. Couple the electric to B17, then release B17’s brake. Each order has its own save.

## Grain elevator M

In 13 start under the timber crane. Board the diesel, press R and push straight through I2 to the empty hopper H43. Couple and release its handbrake. Pull back at a crawl. Press T, then G to step down. Face I2 with Q and walk to the lever. Press E once the last axle passes the blade tips. You can do this while H43 rolls away. Signal stop with Space before reversing. Alternatively, brake at Stop · I2 and press K from the cab. Wait for the horizontal bar.

Push up the branch to M. Use C to see the two orange hatch covers or signal from beside the marks. Match the white stripe below gauge 1 with the white line between the yellow marks on either side. Stop within 0.55 m, cut power and apply at least 50% brake. Press R to load 16 t of wheat. The gauge fills yellow. Once the spout lifts and the lid closes, advance about 5.5 m. Stop at M · 2 and press R again. If you miss a hatch, signal a slow move back. As driver, stop and reverse with X.

After the second fill, pull the 32 t load back through I2 and I1. Stop short of the gate. Hold traffic, open the gate and request the neck. Once the hopper clears the road, shut the gate and release traffic. Clear J3, request track 3 and leave H43 between T3 and the road with room for the electric.

Secure H43, detach and withdraw the diesel clear of J3. Call for pickup with R. Couple the electric and release H43’s handbrake, or assign both actions with K. The job ends when the train leaves.

## Order 14 · Turn the freight around

Board the diesel. Call with R. The electric arrives from the road end on 1 and crosses to 3. Secure B17 and detach the electric. It waits beyond the crossover at the shed end. Deliver G32 to F and B17 to W as in 11. Pull the diesel clear and stop. Press C to watch the loads change.

Collect the same wagons as in 12. Bring the six return pallets and the sawn boards back to 3. Stop as soon as both wagons are past T3, leaving room for the electric between G32 and the road. Secure B17, detach and draw the diesel clear of J3.

Wait for the points. Reverse and park the entire diesel on the works lead between signal W and the road. Leave the crossing open to traffic. Press R and use C to watch the electric pass the wagons on 4, cross back to 3 and reverse onto G32.

Couple the electric to G32 at the road end, then walk back to release B17’s brake at the shed end. Use K to assign both actions. The train returns towards its origin on track 2.

## Loading gauge

Use the same clearance for every vehicle and the signaller’s full flag sweep. Measure from the vehicle centreline above rail level. Allow 2.80 m on each side for the step, handrail, rider and flag. Keep 4.85 m clear overhead. On wired tracks reserve another passage up to 5.78 m for the collector, 1.30 m either side of centre.

Reversing leaves the rider on the same side. Sweep this outline along the line between the bogies, including both overhanging ends, on every route through curves and points. Keep signs, levers, posts, structures and open gates outside the full sweep.

## Yard editor

Choose Editor or press J and choose Yard editor. H lists the editor controls. Sajó opens the three original tasks. Gömöri opens a shed and grain elevator on opposite sides of a 90° turn. Sajó valley opens two linked stations with freight and passenger tasks. Ladder yard opens a four-track transfer with D07 and V43. New starts a blank plan. Keep a copy with Save JSON before replacing a yard. Undo works until you leave the editor. Open JSON loads a whole layout with all its task definitions. A shift in progress saves separately in this browser.

Snap starts on. Click Snap to alternate between the 3 m grid and free placement. Track takes two clicks. Draw a horizontal or vertical straight. Select a track to see which way its distances increase and how much space is clear between the buffers, fouling bars, road crossings and gates. Side choices follow the direction of increasing distance.

Curve joins two parallel straights with a pair of opposing arcs. For a right angle, choose 90° turn. Click a free track end. Move toward the intended exit and check the radius below the plan. Click again to add the bend. Exit straight defaults to 0. Start another turn at the open tip, select Continue to 180° for the same radius, or extend with Track. Both tools need at least 50 m radius. A curve between free ends has no lever.

Shed fits at a free end with 25 m clear. The doors start closed. At a stop, press G to climb down and E at the yellow chain to open both leaves. Keep the entrance clear when closing them. Draw a fence across a gate to leave an opening between the posts. Press Esc to finish the fence.

Choose Switch for all six shapes. Click a rail or the grid to place a block. R rotates the branch direction. A turnout branches from one rail. A crossover joins two parallel tracks. With Snap on the points are 45 m apart at 9 m spacing, or 60 m at 18 m spacing. Existing rails connect automatically. Click the gold + to draw from an open end, or choose Add through track to continue past the points. Track also joins matching ends.

Select a switch to drag it along the rail, move it by 3 m, replace it or remove it. Removal keeps drawn rails, equipment and vehicles. To delete a whole rail, select the straight. Review any connected parts and task changes before confirming. Undo restores the whole edit.

A diamond crosses two routes. A single slip adds one curved route and a double slip adds both. Click the centre to place one. Select the crossing to change routes in place. Ladder starts a diagonal. Branch adds an exit at the next row and Through continues the row on both sides. Each new snapped row is 9 m across and 45 m along. Remove a row at either end with − Row. Convert to ladder splits a compatible turnout into two arcs.

Road takes two clicks. Where a straight road crosses parallel tracks, the plan shows one control for the whole crossing. Joined road segments on the same straight share it. Leave the space between the outer stop lines free of parked vehicles. Gate adds a separate manual gate across a clear straight. Gates start closed.

Choose Industry or Platform and click the track at the loading point. Use Select to drag a site, gate or vehicle. Place engines in separate consists or run a passenger set alone. Touching buffers start coupled. Choose Start load when placing a wagon. In Tasks, select it to change its load, work or destination. A shared group ID requires exactly those wagons in one cut, in any order. With no goals, shunt freely.

## Operating a double slip

In Ladder yard, T2 crosses the diagonal X1. One lever, P3, operates both curves. Press E at the stand beside the middle of the crossing or select P3 under Route while aboard. Wait for the blades to settle.

Read the lantern looking along T2. Each highlighted route works in both directions.

P3 Straight. A vertical white bar means stay on the same track. Follow T2 across the diagonal or stay on X1 between A and T3.

P3 Diverging. A horizontal white bar means change tracks. From A, follow X1 to the left end of T2. From T3, follow X1 to the right end of T2.

For B1 on T3, throw P1 for X1. Leave P2 and P3 straight. Reverse across T2 and around the fixed bend to B1. Couple and release B1’s brake. Pull clear onto A, leave P1 set and throw P2. Reverse onto T1, set B1’s brake and uncouple.

The last axle must clear the junction before you change P3. Park beyond the white–black–white bar to clear the other track.

## Stations and main signals

Main signal marks a free straight end. In Network, place a station and use Line between a + end and a − end at different stations. Both directions share the same line. A junction needs a station. Only the station editor has switches and signals.

New station straights start bare. Interstation lines start wired. Select a track or connection to change Overhead wires. Curves and switch routes normally follow both end tracks. Blue dashes on the editor plan indicate wires. The V43 must start under wire and will stop at its end. The diesel and passenger set can use either type.

A tall two-light main signal on the right governs departure. Red holds the leading buffers inside the station. An unconnected signal stays red. Set the route and direction, fit the tail board and press J from the cab. Green clears the whole section to the next station. Selecting reverse cancels an unused clearance.

Mark the last vehicle before every station departure, including a light engine or passenger set. At a stop, cut power and apply at least half brake. Climb down with G, walk to the rear buffer beam and press E to fit the board. Look for a white plate with two red triangles. Shunting within the station needs no board. The crews in numbered orders handle their own boards.

The board stays on its vehicle after reversing or changing the consist, even if the vehicle is detached. Walk back to the board and press E to pick it up. Carry it to the new rear buffer beam and press E to fit it. Pick up a board before coupling at that end. Changing the board cancels unused clearance. Leave it in place until the whole train is off the line.

On the V43 the high lamp and the two outer lamps show white at a leading cab. The inner pair show red at an exposed trailing cab. Red lamps alone do not replace the board.

The first buffer entering the line puts the signal back to red. Both ends stay red until the last buffer leaves. There are no intermediate signals. Finish the movement through the section before uncoupling or requesting another departure. The service panel shows the occupied line.

## Electric freight and passenger services

The first engine placed starts active. Each diesel has a flagman. Press T to change roles. For a handover, clear the line, stop, cut power and apply at least half brake. Board both crew members and select the driver. Set the engine handbrake with P. A red P lights above the desk. Use N to cycle engines or select one under Engines. Release its handbrake with P before moving. Only one train moves at a time.

The electric locomotive and the two-car passenger train have one driver. X changes ends when stopped and braked. Use G to climb down and board. Use E on foot at brakes and couplings. The diesel retains its two-person crew.

Cable factory C1 takes one hopper of plastic granulate and one flatbed of iron sheets per batch. At each wagon centre mark, stop with power off and at least 50% brake. Press R to unload. Either input can arrive first. When both are in stock, align an empty flatbed and press R for four cable reels. The same flatbed can unload iron and take the reels.

In Cable reels for Gömöri, take H1 to C1 first. Pull ahead 12.4 m for F1. Press R once for the iron and again after unloading for the reels. Reverse, move the board to V1 with Y and request clearance at S2. Bring both wagons inside A1, apply a wagon handbrake and uncouple V1. Leave the wagons together.

For a passenger service, add platform calls in Tasks. Stop with the centre of the two-car set within 1.25 m of the marked platform centre. Cut power and apply at least 50% brake. Press R for a six-second stop. Only the platform-side doors and steps open. Wait for them to close before applying power. The Sajó valley return calls at P1, P2, then P1 again. Serve P1 before the first departure.

## Open shifts

Press H for the key list. O shows the order. Each wagon has its own list of operations. Work different wagons in any sequence. Use W and S for power, [ and ] for 20% brake steps and Space for full brake. At zero power with the brakes released the train coasts. Stop with power off and at least 50% brake before changing direction with X, working couplings, using handbrakes or operating gates. The arrow beside X follows the train’s direction of travel on the plan.

Sound follows the crew member you control. The cab muffles sounds. Lean out to hear more, or press T to listen from the other crew position. The air hiss tracks pressure changes and each axle sounds as it crosses a turnout frog. Use B for the horn in an open shift.

With a diesel, T switches crew members at any time. Each keeps their own location. At rest, press G to climb down and set full brake. Walk with WASD, hold Shift to run, drag or use arrows to look. The plan shows the active walker in yellow.

On foot, face a fitting and press E for the action shown below the view. To find a handwheel, select its vehicle. Select ↔ between two vehicles to mark their joint. Route buttons mark a lever, gate or cabinet. Use Q to face the mark. Walk there and press Q again to line up the view.

The driver uses either cab ladder at rest. The flagman can board or leave a corner step at up to 3 km/h with space to land. Use G to board or climb down. If a fitting is also in reach, E operates it. Stepping on or off while moving leaves the train rolling. Power requires a driver aboard, handbrakes released on the moving vehicles and the other person clear of the line.

In Four hoppers, stop road traffic at R3 before moving. Press T to take the flagman, G to climb down and Q to face the yellow R3 cabinet. Walk past H4 and press E at the cabinet. The red-edged crosses face the road. Their two red lamps flash alternately when the road is held. Check for the lower green light above the small white X facing the train. The upper red light means stop.

Use E at either outside cabinet even while rolling. A hold stops traffic at both ends. Vehicles already past a stop line continue beyond the last rail. Wait for green on the rail repeaters. Reopen the road only after every buffer on every track has cleared it. Use either gate post to open or close a gate. Clear the gate before closing it. A road cabinet controls only the crossing. While aboard, you can also operate points, gates and crossings from the panel or plan.

Read the lantern along the rails. A vertical bar and white on top of the weight mean straight. For diverging, the lantern turns 90 degrees to show a horizontal bar. The weight leans towards the branch with red on top. The painted halves are fixed to the lever. The plan shows the curve in green.

You can throw a switch while the train rolls. The last axle must clear the section from the blade tips to the end of the check rails. A crossover has one control. Both ends must be clear of wheels.

The low white–black–white bar marks where the two loading gauges separate. Leave the entire wagon, including its buffers, beyond it when parking on the fork. A wagon inside the bar can obstruct the other route even with the lever unlocked. Clear guides the whole cut to a stopping place.

When approaching a switch from the fork, you can pass the bar and stop short of the switchwork to throw the lever. If the first axle would enter from a route the switch is set against, the train stops and you lose 30 points.

Select a vehicle and a loading point or track position, then press K or Send flagman. You can also pick a vehicle and click a site or spot on the plan. Use Buffer contact to watch the leading end or Clear to watch the rear at a switch. A rider moves to the chosen wagon at a stop. A flagman on foot stays in place when you change the target.

As driver, V centres the view on the flagman. Scroll to zoom. Press V again to return. Circles mean towards the flagman. Sideways sweeps mean away. Low, middle and high gestures call for slow, normal and fast movement. A steady flag overhead means stop. You control power and braking. U sends the rider to the opposite step at rest.

As flagman, give signals from the step or the ground. Leave the driver in the cab. Press 1, 2 or 3 for slow, normal or fast towards you. Press 4, 5 or 6 for slow, normal or fast away. Expect about 1, 6 or 15 km/h. Press Space to stop. The driver chooses direction when you signal and stops before reversing. Passing the flagman does not reverse the move. On a step, W and S request normal or slow in the current direction. On foot, WASD walks.

U sends the driver to the other window. Upper and lower refer to the sides of the plan. Stay clear of the moving train and within 110 m of the driver. If a wagon, gate or building hides you, the driver brakes and a message tells you why. Move into view or press U. Wait for In sight, then signal again.

For a site or spot, the flagman first calls the nearest obstruction or switch that would send you the wrong way. The distance then runs from the leading buffers to the stopping point. For H4 to G, hold R3, keep P1 straight and stop short of P2 if it is straight. Set P2 diverging towards M. The distance now refers to H4 under the spout. Check route means there is no direct move to the target in this direction. Plan a reversal or choose an intermediate spot.

C changes view. F looks back. A and D lean in the cab. Z centres the view. M toggles the plan. Tab toggles the crew panel. Press I for full screen with only key hints. Press I again to hide the hints and once more to restore the panels. Esc leaves full screen or pauses the normal view. L opens these rules.

Watch the window beside either yellow wheel. As the handwheel turns, a red and white striped bar rises to fill the window when you apply the brake. It drops out of sight when you release it, leaving the window black. A red P on the live plan marks every vehicle with its handbrake on.

Uncouple by hand. On foot, press E at a yellow wheel to set a handbrake on each group you plan to leave behind. Face the touching buffers and press E to uncouple. The diesel has a yellow handwheel beside each ladder and a wheel you can click in the cab.

Couple by hand. Bring buffers together at up to 3 km/h. Stop and climb down. Face the joint and press E. Coupling leaves the brakes as you set them. Use E at each applied handwheel on the moving train before driving away.

Hard contact costs two points per started km/h above 3. Hitting a track limit costs 30 points and entering an unprotected crossing costs 40.

Each loading point has marks on both sides. Line up the white stripe on the wagon with the white line between the yellow limits. The warehouse, crane, cable factory and oil depot accept the wagon centre within 1.25 m. Stop, cut power, apply at least 50% brake and let pressure build. Press R from either role, on foot or aboard. Each transfer takes six seconds.

At an elevator, line up the stripe below an empty numbered gauge within 0.55 m of the spout. Stop and press R when prompted. The gauge fills yellow on both sides of the hopper. Move 5.5 m to the other hatch, stop and press R again. Either hatch can go first. Half-filled hoppers keep their load when saved. Both halves must be full for the order to count the load.

At G in Four hoppers, signal from the side opposite the silos, towards the top of the plan. The curve can hide you on the silo side. The distance prompt gives the remaining move to an empty hatch. If you overshoot, use 1 or 4 to creep back. At the controls, stop and reverse with X.

Finish stopped with every required load, destination and group in place, goal wagons detached from the diesel and roads open.
`;function fe(e){const t="M34 52H206 M62 14L178 90",a="M34 52H69Q120 52 156 75.59L178 90 M206 52H171Q120 52 84 28.41L62 14",n=e?a:t;return`<svg viewBox="0 0 240 104" aria-hidden="true">
    <g fill="none">
      <path d="${t} ${a}" stroke="#b5c3b9" stroke-width="3"/>
      <path d="${n}" stroke="#00695c" stroke-width="7"/>
      <path d="${n}" stroke="#ffe173" stroke-width="2.4"/>
      <rect x="108" y="75" width="18" height="18" rx="2" fill="#142f32"/>
      <path d="${e?"M110 84h14":"M117 77v14"}" stroke="white" stroke-width="4"/>
    </g>
    <g fill="#142f32" stroke="none" font-family="sans-serif" font-weight="bold" font-size="13">
      <text x="7" y="57">T2</text><text x="216" y="57">T2</text>
      <text x="6" y="18">X1 · T3</text><text x="188" y="95">X1 · A</text>
      <text x="81" y="89">P3</text>
    </g>
  </svg>`}function Tt(e){var t;for(const a of e.querySelectorAll("p")){const n=(t=a.textContent)==null?void 0:t.match(/^(P3 (Straight|Diverging))\. (.+)$/);if(!n)continue;const[,o,s,i]=n,r=document.createElement("span"),l=document.createElement("strong");l.textContent=o,r.append(l,i),a.className="slipExample",a.replaceChildren(r),a.insertAdjacentHTML("afterbegin",fe(s==="Diverging"))}}export{pt as $,ee as A,_e as B,Je as C,te as D,v as E,Ge as F,Fe as G,N as H,j as I,k as J,tt as K,Be as L,ze as M,ot as N,Oe as O,Le as P,le as Q,Ze as R,se as S,ae as T,ut as U,m as V,A as W,vt as X,wt as Y,Pe as Z,Qe as _,Ue as a,Ce as a0,Ee as a1,bt as a2,ft as a3,Re as a4,Me as a5,mt as a6,ge as a7,we as a8,gt as a9,kt as aA,K as aB,ce as aC,Xe as aD,ie as aE,Ve as aF,qe as aa,$ as ab,He as ac,je as ad,Ne as ae,st as af,re as ag,nt as ah,ye as ai,xe as aj,Ae as ak,B as al,pe as am,O as an,Ie as ao,Se as ap,De as aq,at as ar,Q as as,Te as at,We as au,Ke as av,L as aw,$e as ax,et as ay,W as az,X as b,ne as c,lt as d,q as e,dt as f,it as g,S as h,ke as i,M as j,yt as k,ve as l,ht as m,rt as n,be as o,Tt as p,_ as q,f as r,me as s,ct as t,ue as u,Z as v,w,J as x,Ye as y,de as z};
