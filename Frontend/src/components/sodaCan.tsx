"use client"

import { useFrame } from "@react-three/fiber";
import { Environment, Merged, useGLTF, useTexture } from "@react-three/drei";
import React, { forwardRef, useMemo, useRef } from "react";
import { useEffect, useState } from "react";
import * as THREE from "three";

const metalMaterial = new THREE.MeshPhysicalMaterial({
    color: "#bbbbbb",
    metalness: 1,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.4,
    reflectivity: 0.5,
    });

const flavourTextures = {
    watermelon: "/Images/watermelon.png",
    strawberry: "/Images/strawberryLime2.png",
    cherry: "/Images/cherry.png",
    
};

export type SodaCanProps =  {
    flavour?: keyof typeof flavourTextures; // default is watermelon
    scale?: number;
    position?: [number, number, number];
    rotation?:[number,number,number];
};

export const SodaCan = forwardRef<THREE.Group, SodaCanProps>(
    ({ flavour = "watermelon", scale = 1, rotation=[0,0,0], ...props }, ref) => {
        const label = useTexture(flavourTextures[flavour]);

        const droplets = useTexture('/Images/dropletmap.jpg')
        //const dropletroughness = useTexture('/Images/Leaking016B_2K-JPG_Roughness.jpg')

        droplets.wrapS = droplets.wrapT = THREE.RepeatWrapping;
        droplets.repeat.set(1, 1)
        droplets.colorSpace = THREE.NoColorSpace
        //dropletroughness.colorSpace = THREE.NoColorSpace

        label.wrapS = THREE.RepeatWrapping;
        label.wrapT = THREE.ClampToEdgeWrapping;
        label.repeat.set(1,1);
        label.offset.set(0,0.055);
        label.flipY = true; //fix any invertations
        label.colorSpace = THREE.SRGBColorSpace //nicer colours
    
    const profile = useMemo(() => {
        const start = new THREE.Vector3(0.7, 0, 0);   // bottom radius
        const control1 = new THREE.Vector3(0.75, 0.05, 0);
        const control2 = new THREE.Vector3(0.75, 1.95, 0);
        const end = new THREE.Vector3(0.7, 2, 0);

        const curve = new THREE.CubicBezierCurve3(start, control1, control2, end);

        const points = curve.getPoints(50);

        return points.map(p => new THREE.Vector2(p.x, p.y));
    },[]);

    const topprofile = useMemo(() => {
        const start = new THREE.Vector3(0.7069, 0, 0);   // bottom radius
        const control1 = new THREE.Vector3(0.7, 0.05, 0);
        const control2 = new THREE.Vector3(0.4, 0.5, 0);
        const end = new THREE.Vector3(0.6, 0.2, 0);

        const curve = new THREE.CubicBezierCurve3(start, control1, control2, end);

        const points = curve.getPoints(50);

        return points.map(p => new THREE.Vector2(p.x, p.y));
    },[]);

    const fulltopprofile = useMemo(() => {
        const bodystart = new THREE.Vector3(0.7, 0, 0);   // bottom radius
        const bodycontrol1 = new THREE.Vector3(0.75, 0.05, 0);
        const bodycontrol2 = new THREE.Vector3(0.75, 1.95, 0);
        const bodyend = new THREE.Vector3(0.7, 2, 0);

        const bodycurve = new THREE.CubicBezierCurve3(bodystart, bodycontrol1, bodycontrol2, bodyend);

        const bodypoints = bodycurve.getPoints(50);

        const topBendstart = new THREE.Vector3(0.7069, 0, 0);   // bottom radius
        const topBendcontrol1 = new THREE.Vector3(0.7, 0.05, 0);
        const topBendcontrol2 = new THREE.Vector3(0.4, 0.5, 0);
        const topBendend = new THREE.Vector3(0.6, 0.2, 0);

        const topBendcurve = new THREE.CubicBezierCurve3(topBendstart, topBendcontrol1, topBendcontrol2, topBendend);

        const topBendpointsraw = topBendcurve.getPoints(50);

        const topBendpoints = topBendpointsraw.map(p =>
            new THREE.Vector2(p.x,p.y +2) //this moves the top part by the can height
        );

        const bodypoints2D = bodypoints.map(p => 
            new THREE.Vector2(p.x,p.y)
        );

        return [...bodypoints2D, ...topBendpoints];
    }, []);

    const canlipprofile = useMemo(() => {
        const start = new THREE.Vector3(0.58, 0, 0);   // bottom radius
        const control1 = new THREE.Vector3(0.54, 0.1, 0);
        const control2 = new THREE.Vector3(0.58, 0.17, 0);
        const end = new THREE.Vector3(0.48, 0.1, 0);

        const curve = new THREE.CubicBezierCurve3(start, control1, control2, end);

        const points = curve.getPoints(50);

        return points.map(p => new THREE.Vector2(p.x, p.y));
    },[]);
    
    const bottomprofile = useMemo(() => {
        const start = new THREE.Vector3(0.7069, 0, 0);   // bottom radius
        const control1 = new THREE.Vector3(0.7, 0.05, 0);
        const control2 = new THREE.Vector3(0.4, 0.35, 0);
        const end = new THREE.Vector3(0.4, 0.005, 0);

        const curve = new THREE.CubicBezierCurve3(start, control1, control2, end);

        const points = curve.getPoints(50);

        return points.map(p => new THREE.Vector2(p.x, p.y));
    },[]);

    const geometry = useMemo(() => {
        const geo = new THREE.LatheGeometry(fulltopprofile, 128);

        geo.computeBoundingBox();
        geo.computeVertexNormals();

        return geo;
    }, [fulltopprofile]);

    const uv = geometry.attributes.uv;
    const position = geometry.attributes.position;

    const box = geometry.boundingBox;
    const height = box.max.y - box.min.y;

    for (let i = 0; i < position.count; i++) {
        const x = position.getX(i);
        const y = position.getY(i);
        const z = position.getZ(i);

        const angle = Math.atan2(z, -x);
        const u = (angle + Math.PI) / (Math.PI * 2);
        const v = (y - box.min.y) / height;

        uv.setXY(i, u, v);
    }

    uv.needsUpdate = true;

    //make smy cans wait until the html is fully loaded before rendering cans

    const [visible, setVisible] = useState(false);

    useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timeout);
    }, [])


    

        return (
            <group ref={ref} visible={visible} scale={scale} rotation={rotation} {...props}>
    
 
                {/*closing the top of the can */}

                <mesh material={metalMaterial} position={[0, 2.3, 0]}>
                    <cylinderGeometry args={[0.5, 0.5, 0.03, 128]} />
                </mesh>
                
            {/*The lip part of the can */}

                <mesh material={metalMaterial} position={[0, 2.22, 0]} >
                    <latheGeometry args={[canlipprofile, 128]} /> 
                </mesh>

                <mesh rotation={[0,-1, 0]}>
                    <primitive object={geometry} attach="geometry" />
                    <meshPhysicalMaterial
                        map={label}
                        metalness={0.7}
                        roughness={0.3}
                        roughnessMap={droplets}
                        clearcoat={0.3}
                        clearcoatRoughness={0.02}
                        normalMap={droplets}
                        normalScale={[4, 2]}
                        envMapIntensity={1}
                    />
                </mesh>

                {/*The bottom of the can */}
                <mesh material={metalMaterial} position={[0, 0.05, 0]} rotation={[Math.PI, 0, 0]}>
                    <latheGeometry args={[bottomprofile, 128]} />
                </mesh>

                {/*The can bottom lip */}

                <mesh material={metalMaterial} position={[0, 0., 0]} rotation={[Math.PI, 0, 0]}>
                    <latheGeometry args={[canlipprofile, 128]} /> 
                </mesh>

                {/*closing the bottom of the can */}

                <mesh material={metalMaterial} position={[0, 0.01, 0]} >
                    <cylinderGeometry args={[0.5, 0.5, 0.03, 128]} />
                </mesh>


                {/* Making the label */}
                {/* <mesh position={[0, 1, 0]}>
                    <cylinderGeometry args={[0.736, 0.740, 1.955, 128, 1, true]} />
                    <meshStandardMaterial map={label}  roughness={0.5}/>
                </mesh> */}
                            

    {/* syntax is: radius, tube, radial segments, tubular segments */}
                

            



            
            

                {/*Making the can tab */}

                {/* <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.2, 0.03, 16, 100]} />
                    <meshStandardMaterial color="#ccc" metalness={1} roughness={0.2} />
                </mesh> */}
                


                    
                
            </group>
    
        );
    }
);

SodaCan.displayName = "SodaCan";


