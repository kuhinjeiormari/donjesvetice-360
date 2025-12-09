var APP_DATA = {
  "scenes": [
    {
      "id": "0-ulaz",
      "name": "Ulaz",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.49271572236895267,
          "pitch": 0.16866634553351467,
          "rotation": 0,
          "target": "1-soba"
        },
        {
          "yaw": 0.4026744333853216,
          "pitch": 0.15937726566046528,
          "rotation": 0,
          "target": "2-kupaona"
        },
        {
          "yaw": 0.013296410318350382,
          "pitch": 0.39542297085679223,
          "rotation": 0,
          "target": "3-ulaz-u-dnevni"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-soba",
      "name": "Soba",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6033565051616039,
          "pitch": 0.6121860978805724,
          "rotation": 0,
          "target": "0-ulaz"
        },
        {
          "yaw": 1.4370745324934093,
          "pitch": 0.1714307899607661,
          "rotation": 0,
          "target": "2-kupaona"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-kupaona",
      "name": "Kupaona",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4330782836255072,
          "pitch": 0.22497282093675253,
          "rotation": 0,
          "target": "1-soba"
        },
        {
          "yaw": 1.4885770290343814,
          "pitch": 0.7556051974194347,
          "rotation": 0,
          "target": "0-ulaz"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-ulaz-u-dnevni",
      "name": "Ulaz u dnevni",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.076817242514613,
          "pitch": 0.42011628572695514,
          "rotation": 0,
          "target": "0-ulaz"
        },
        {
          "yaw": 2.702068034638356,
          "pitch": 0.12958640076617023,
          "rotation": 0,
          "target": "2-kupaona"
        },
        {
          "yaw": -2.943541519507077,
          "pitch": 0.1398694499129629,
          "rotation": 0,
          "target": "1-soba"
        },
        {
          "yaw": 1.0726393993977439,
          "pitch": 0.47428109045518774,
          "rotation": 0,
          "target": "4-kuhinja"
        },
        {
          "yaw": -1.0309175574250276,
          "pitch": 0.5851292111978168,
          "rotation": 0,
          "target": "5-dnevni"
        },
        {
          "yaw": -1.4787521783906499,
          "pitch": 0.3221253431470785,
          "rotation": 0,
          "target": "6-kauc"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-kuhinja",
      "name": "Kuhinja",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5227707993762394,
          "pitch": 0.5693485871278678,
          "rotation": 0,
          "target": "3-ulaz-u-dnevni"
        },
        {
          "yaw": 1.3377595880859854,
          "pitch": 0.433004514079542,
          "rotation": 0,
          "target": "5-dnevni"
        },
        {
          "yaw": 1.4256757509171374,
          "pitch": 0.2473977147753832,
          "rotation": 0,
          "target": "6-kauc"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-dnevni",
      "name": "Dnevni",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.39088260495360494,
          "pitch": 0.4541802897235634,
          "rotation": 0,
          "target": "3-ulaz-u-dnevni"
        },
        {
          "yaw": 3.087396063276586,
          "pitch": 0.6835974074277615,
          "rotation": 0,
          "target": "6-kauc"
        },
        {
          "yaw": 0.17432141088914221,
          "pitch": 0.35404815658941047,
          "rotation": 0,
          "target": "4-kuhinja"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-kauc",
      "name": "Kauc",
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
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.12525734214210438,
          "pitch": 0.5130737185909275,
          "rotation": 0,
          "target": "5-dnevni"
        },
        {
          "yaw": 0.23117773144873155,
          "pitch": 0.29525509053670085,
          "rotation": 0,
          "target": "3-ulaz-u-dnevni"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Stan Donje Svetice",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
