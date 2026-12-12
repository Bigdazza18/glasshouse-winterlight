import QtQuick 2.4
Item {
    id: f
    property real t
    property var bulbs: [[101,839],[183,859],[264,875],[346,886],[427,891],[509,888],[590,880],[671,867],[142,758],[224,772],[305,781],[386,784],[468,777],[549,763],[631,744],[183,634],[265,656],[346,672],[427,677],[508,672],[590,659],[224,550],[305,565],[386,570],[468,561],[549,541],[265,431],[346,455],[427,463],[508,453],[306,343],[387,357],[467,341],[347,231],[427,249]]
    width: 800; height: 970
    Image { source: "fir.webp" }
    Repeater {
        model: f.bulbs.length
        Image {
            source: "spark.webp"
            x: f.bulbs[index][0]-60; y: f.bulbs[index][1]-60
            opacity: Math.pow((1+Math.sin(f.t*(2+index%4)+index*9.7))/2,4)
            scale: .28+.61*opacity
            rotation: f.t*24+index*81
        }
    }
    Image { source: "spark.webp"; x: 340; y: 40; scale: 1.7+.48*Math.sin(f.t*3); rotation: f.t*19 }
    Image { source: "parcels.webp"; x: 100; y: 820 }
}
