import * as THREE from 'three';
import {useRef, useEffect, useState} from 'react';
import { useThree } from '@react-three/fiber';

export function useCalculateDrop(TargetY){ //hooks must start with use
    const { camera, size } = useThree();
    const [canY, setCanY] = useState(null);

    useEffect(() => {
         if (canY === null) {
           const distance = camera.position.z;
           const vFov = (camera.fov * Math.PI) / 180; //this turns degrees(fov) into radians for further calculation
           const visibleHeight = 2 * Math.tan(vFov / 2) * distance;
           const pixel_calc = -(TargetY / size.height) * 2 + 1;
           const three_worldY = (pixel_calc * visibleHeight) / 2;
           setCanY(three_worldY);
            console.log("calculations",three_worldY);
         }
       }, [camera, size.height, TargetY]);


       return canY;
}
