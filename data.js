var APP_DATA = {
  "scenes": [
    {
      "id": "0-living-02",
      "name": "Living 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.061244748754765155,
        "pitch": 0.004628235797342839,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -2.455441115697049,
          "pitch": 0.020418126842184137,
          "rotation": 5.497787143782138,
          "target": "1-master-bedroom"
        },
        {
          "yaw": 3.1384115538043904,
          "pitch": 0.029778190752601574,
          "rotation": 3.141592653589793,
          "target": "2-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-master-bedroom",
      "name": "Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.028517890125787204,
        "pitch": -0.02547242098020064,
        "fov": 0.9138424657488855
      },
      "linkHotspots": [
        {
          "yaw": 1.9145097811540008,
          "pitch": -0.03463862724018085,
          "rotation": 0.7853981633974483,
          "target": "0-living-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living",
      "name": "Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.0383754861954646,
        "pitch": -0.009005665754274972,
        "fov": 0.9138126599488581
      },
      "linkHotspots": [
        {
          "yaw": -0.0004385348588726856,
          "pitch": 0.18592034363737753,
          "rotation": 0,
          "target": "0-living-02"
        },
        {
          "yaw": -1.7803144584557486,
          "pitch": 0.009732860376740149,
          "rotation": 4.71238898038469,
          "target": "1-master-bedroom"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
