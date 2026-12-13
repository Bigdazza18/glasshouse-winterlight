import QtQuick 2.4
Item {
    id: p
    property real pose: 0
    property int suit: 0
    width: 240; height: 320
    transformOrigin: Item.Bottom
    Image { source: p.suit ? "pip1.png" : "pip0.png" }
    Repeater {
        model: 2
        Image {
            source: "wing.png"
            x: index ? 172 : 16; y: 175
            transformOrigin: Item.Top
            rotation: (index ? -1 : 1)*(19+p.pose*114)
        }
    }
}
