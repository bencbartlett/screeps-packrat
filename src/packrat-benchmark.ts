globalThis.Game = {
//@ts-ignore
	cpu: {
		getUsed: () => performance.now(),
	},
	creeps: {},
	structures: {},
}

class RP {
  x:number;
  y:number;
  roomName:string;
  constructor(x:number,y:number,roomName:string) {
    this.x=x;
    this.y=x;
    this.roomName=roomName;
  };
  isEqualTo(other:any): boolean {
    return this.x==other.x && this.y==other.y && this.roomName==other.roomName;
  };
}

//@ts-ignore
globalThis.RoomPosition = RP;

for ( let i=0; i<1000; i++ ) {
  //@ts-ignore
  Game.creeps[i.toString()] = {
    id: [...Array(24)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join(''),
    pos: new RoomPosition(Math.floor(Math.random()*50),Math.floor(Math.random()*50),(Math.random()<0.5?"E":"W")+Math.floor(Math.random()*50)+(Math.random()<0.5?"S":"N")+Math.floor(Math.random()*50)),
  }
}

for ( let i=0; i<1000; i++ ) {
  //@ts-ignore
  Game.structures[[...Array(24)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('')] = {
    pos: new RoomPosition(Math.floor(Math.random()*50),Math.floor(Math.random()*50),(Math.random()<0.5?"E":"W")+Math.floor(Math.random()*50)+(Math.random()<0.5?"S":"N")+Math.floor(Math.random()*50)),
  }
}

import { PackratTests } from 'src/packrat-tests.js';
PackratTests.run();