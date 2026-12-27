import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {DUR,FPS} from './mesin/waktu';
export const Root:React.FC=()=><Composition id="PrasaraBisnisRetail" component={Video} width={1080} height={1920} fps={FPS} durationInFrames={DUR} defaultProps={{suara:false}}/>;
