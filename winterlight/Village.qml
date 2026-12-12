import QtQuick 2.4
Item {
    id: v
    property real t
    property int k
    property bool loaded
    width: 2160; height: 1220
    x: -120+101*Math.sin(t*.21+k*2)
    y: -70+43*Math.cos(t*.28+k)
    scale: 1.028+.027*Math.cos(t*.25+k)
    function ease(a) { return .5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,a))) }
    Image {
        asynchronous: true
        cache: false
        source: v.loaded ? "night"+v.k+".webp" : ""
    }
    Repeater {
        model: 15
        Image {
            source: "spark.webp"
            x: 130+index*827%1750; y: 80+index*257%370
            scale: .25+.23*Math.cos(index+v.t*1.8)
            opacity: .6; rotation: 15*v.t
        }
    }
    Loader {
        active: v.loaded
        asynchronous: true
        sourceComponent: [tree, fight, ice, flight, train, snowman][v.k]
    }
    Component {
        id: tree
        Item {
            Fir { x: 680; y: 94; t: v.t }
            Repeater {
                model: 2
                Item {
                    x: 1080+(index?1:-1)*(535+68*Math.sin(v.t*1.9))
                    y: 1040
                    Image { source: "shade.webp"; x: -150; y: -37 }
                    Penguin {
                        x: -120; y: -320-65*Math.abs(Math.sin(v.t*3.8))
                        rotation: 14*Math.sin(v.t*3.8+index*3.14)
                        suit: index; pose: .5+.43*Math.cos(v.t*3.8)
                    }
                }
            }
        }
    }
    Component {
        id: fight
        Item {
            id: game
            property real phase: v.t%4
            property int side: phase<2 ? 0 : 1
            property real u: phase%2
            property real a: Math.min(1,u/1.36)
            Repeater {
                model: 2
                Item {
                    x: index?1610:550; y: 984
                    Image { source: "shade.webp"; x: -150; y: -30 }
                    Penguin {
                        suit: index; x: -120; y: -320+(index===game.side ? 0 : 57*Math.pow(Math.sin(game.a*3.14),6))
                        rotation: (index?1:-1)*(index===game.side ? -17*Math.cos(game.a*2.8) : 19*Math.sin(Math.max(0,game.u-1.36)*4.9))
                        pose: index===game.side ? .88*(1-v.ease(game.a*1.6)) : v.ease((game.u-1.18)*3)*(1-v.ease((game.u-1.6)*3))
                    }
                    Repeater { model: 6; Image { source: "ball.webp"; scale: .26; x: -220+index*45; y: -101-index%2*10 } }
                }
            }
            Item {
                x: 1080+(game.side?-1:1)*(-415+855*game.a)
                y: 787-438*4*game.a*(1-game.a)
                Image { source: "ball.webp"; x: -110; y: -110; scale: .3; visible: game.a<1 }
                Repeater {
                    model: 14
                    Image {
                        property real dt: Math.max(0,game.u-1.36)
                        source: "ball.webp"; scale: .042+.018*(index%4)
                        opacity: 1-v.ease(dt*1.6); visible: dt>0
                        x: -110+dt*370*Math.cos(index*3.59)
                        y: -110+dt*(330*Math.sin(index*3.59)-240)+dt*dt*670
                    }
                }
            }
        }
    }
    Component {
        id: ice
        Item {
            Fir { x: 112; y: 185; scale: .49; t: v.t }
            Repeater {
                model: 2
                Item {
                    property real a: v.t*.82+index*Math.PI
                    x: 1080+590*Math.cos(a); y: 952+94*Math.sin(a)
                    z: y
                    scale: .8+.16*Math.sin(a)
                    Image { x: -150; y: -38; source: "shade.webp" }
                    Penguin { x: -120; y: -319; suit: index; pose: .48+.16*Math.cos(4*parent.a); rotation: 18*Math.cos(parent.a) }
                    Repeater {
                        model: 2
                        Rectangle { x: -84+index*88; y: -9; width: 82; height: 9; radius: 4; color: "#e4ffff" }
                    }
                }
            }
        }
    }
    Component {
        id: flight
        Item {
            x: -1020+v.t*218
            y: 423+104*Math.cos(v.t*.72)
            rotation: -9*Math.sin(v.t*.72)
            scale: .92
            Repeater {
                model: 26
                Image {
                    source: "spark.webp"; x: -65-index*19; y: 116+index*3+Math.sin(index+v.t*4)*32
                    opacity: (1-index/26)*(.56+.44*Math.cos(v.t*5+index)); scale: .62
                }
            }
            Image { source: "sled.webp" }
            Rectangle { x: 385; y: 118; height: 4; width: 578; color: "#ffc255" }
            Repeater {
                model: 2
                Item {
                    id: deer
                    x: 444+index*323; y: -48+14*Math.sin(index+v.t*5)
                    property int frame: Math.floor((v.t*12+index*2)%6)
                    Repeater {
                        model: 6
                        Image { source: "deer"+index+".webp"; visible: index === deer.frame }
                    }
                }
            }
        }
    }
    Component {
        id: train
        Item {
            x: -1900+v.t*269; y: 682
            Repeater {
                model: 4
                Image { x: index*400; source: "coach.webp" }
            }
            Image { x: 1600; source: "engine.webp" }
            Repeater {
                model: 10
                Image { source: "wheel.webp"; x: 38+400*Math.floor(index/2)+220*(index%2); y: 166; rotation: v.t*308 }
            }
            Repeater {
                model: 19
                Image {
                    property real age: (index*.26+v.t)%4.94
                    source: "steam.webp"; x: 1855-age*270; y: -98-age*109+25*Math.sin(age*4+index)
                    scale: .41+age*.34; opacity: .66*(1-age/4.94)
                }
            }
        }
    }
    Component {
        id: snowman
        Item {
            Image { source: "shade.webp"; x: 930; y: 1004; scale: 1.55 }
            Repeater {
                model: 3
                Image {
                    property real a: v.ease((v.t-1-index*2.45)/2.35)
                    source: "ball.webp"; scale: 1.56-index*.28
                    x: 970+(index%2?1:-1)*1360*(1-a)
                    y: 762-225*index*a-425*Math.sin(a*Math.PI)
                }
            }
            Image { source: "sticks.webp"; x: 880; y: 432; opacity: v.ease(v.t-8) }
            Image { source: "hat.webp"; x: 945; y: -385+602*v.ease((v.t-8.4)/1.6); rotation: 50*(1-v.ease((v.t-8.4)/1.6)) }
            Repeater {
                model: 2
                Penguin {
                    x: 960+(index?1:-1)*(410+750*(1-v.ease((v.t-5)/4)))
                    suit: index; y: 690-52*Math.abs(Math.sin(v.t*4))
                    pose: .44+.4*Math.sin(v.t*4); rotation: 12*Math.cos(v.t*4)
                }
            }
        }
    }
}
