import QtQuick 2.4
import Eos.Window 0.1
WebOSWindow {
    id: win
    width: 1920
    height: 1080
    windowType: "_WEBOS_WINDOW_TYPE_SCREENSAVER"
    appId: "com.webos.app.screensaver"
    title: "Screen Saver"
    visible: true
    color: "black"
    property int level: __TVWEB_LEVEL__
    property real offset: 14 * Math.floor(Math.random()*6) + 2
    property real elapsed: 0
    property real clock: offset + elapsed
    NumberAnimation on elapsed {
        from: 0; to: 8400; duration: 8400000
        loops: Animation.Infinite; running: true
    }
    Repeater {
        model: 2
        Item {
            id: pane
            width: 1920; height: 1080
            property real age: (win.clock + 14*index)%28
            property int scene: (2*Math.floor((win.clock+4-14*index+84)/28)+index)%6
            visible: age < 16
            z: age < 14 ? 1 : 0
            opacity: age < 2 ? (1-Math.cos(age*1.5707963))/2 : 1
            // Decode the upcoming landscape four seconds before the dissolve.
            Village {
                t: pane.age < 16 ? pane.age : 0
                k: pane.scene
                loaded: pane.age < 16 || pane.age >= 24
            }
        }
    }
    // Move groups together, keeping individual flake positions static.
    Repeater {
        model: 8
        Item {
            id: drift
            property int group: index
            z: 3
            x: 38*Math.sin(win.clock*(.36+.05*group)+group)
            y: (win.clock*(24+10*group))%1100
            Repeater {
                model: 12
                Rectangle {
                    property int n: index*8+drift.group
                    width: 3+drift.group*.62; height: width; radius: width/2
                    x: (n*683)%2010-45
                    y: (n*317)%1100-10
                    color: "#eefaff"
                    opacity: .33+drift.group*.06
                    Rectangle { y: -1100; width: parent.width; height: width; radius: width/2; color: parent.color }
                }
            }
        }
    }
    Rectangle { anchors.fill: parent; color: "black"; opacity: win.level ? 0 : 0.24; z: 4 }
}
