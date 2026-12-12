// Рендер-ферма: только композиции эпизодов Ice Age, которые рендерим на GitHub Actions.
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Ep2New, EP2N_SEC} from './iceage/Ep2New';
import {Ep1New, EP1N_SEC} from './iceage/Ep1New';
import {Ep1NewPl, EP1N_SEC as EP1N_SEC_PL} from './iceage/Ep1NewPl';
import {Ep4Elefanti, EP4_SEC} from './iceage/Ep4Elefanti';
import {Ep5Lupo, EP5_SEC} from './iceage/Ep5Lupo';
import {Ep6Orso, EP6_SEC} from './iceage/Ep6Orso';

const FarmRoot: React.FC = () => (
  <>
    <Composition id="Ep2New30" component={Ep2New} durationInFrames={Math.round(EP2N_SEC * 30)} fps={30} width={1280} height={720} />
    <Composition id="Ep2New60" component={Ep2New} durationInFrames={Math.round(EP2N_SEC * 60)} fps={60} width={2560} height={1440} />
    <Composition id="Ep1New30" component={Ep1New} durationInFrames={Math.round(EP1N_SEC * 30)} fps={30} width={1280} height={720} />
    <Composition id="Ep4Elefanti30" component={Ep4Elefanti} durationInFrames={Math.round(EP4_SEC * 30)} fps={30} width={1280} height={720} />
    <Composition id="Ep5Lupo30" component={Ep5Lupo} durationInFrames={Math.round(EP5_SEC * 30)} fps={30} width={1280} height={720} />
    <Composition id="Ep5Lupo60" component={Ep5Lupo} durationInFrames={Math.round(EP5_SEC * 60)} fps={60} width={2560} height={1440} />
    <Composition id="Ep6Orso30" component={Ep6Orso} durationInFrames={Math.round(EP6_SEC * 30)} fps={30} width={1280} height={720} />
    <Composition id="Ep6Orso60" component={Ep6Orso} durationInFrames={Math.round(EP6_SEC * 60)} fps={60} width={2560} height={1440} />
    <Composition id="Ep6Orso1080" component={Ep6Orso} durationInFrames={Math.round(EP6_SEC * 60)} fps={60} width={1920} height={1080} />
    <Composition id="Ep4Elefanti60" component={Ep4Elefanti} durationInFrames={Math.round(EP4_SEC * 60)} fps={60} width={2560} height={1440} />
    <Composition id="Ep1NewPl60" component={Ep1NewPl} durationInFrames={Math.round(EP1N_SEC_PL * 60)} fps={60} width={2560} height={1440} />
    <Composition id="Ep1New60" component={Ep1New} durationInFrames={Math.round(EP1N_SEC * 60)} fps={60} width={2560} height={1440} />
  </>
);
registerRoot(FarmRoot);
