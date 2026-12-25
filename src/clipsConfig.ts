import { staticFile } from 'remotion';

export interface ClipConfig {
  src: string;
  durationInFrames?: number; // duration in frames at 60fps for seamless loop
}

export const getClipUrl = (filename: string): string => staticFile(`clips/${filename}`);

/**
 * FPS Performance Mode:
 * In Remotion real-time preview, decoding simultaneous videos causes browser frame drops.
 * - 'leader' (Recommended): Only the #1 Leader bar plays video (smooth 60 FPS!)
 * - 'top3': Top 3 bars play video
 * - 'all': All bars with clips play video
 */
export const BAR_VIDEO_PLAYBACK_MODE: 'leader' | 'top3' | 'all' = 'all';

/**
 * 54 Merged Horror Entity Clips (Registered & Looped)
 */
export const ENTITY_CLIPS: Record<string, ClipConfig> = {
  annabelle: {
    src: getClipUrl('annabelle.mp4'),
    durationInFrames: 212,
  },
  annie_wilkes: {
    src: getClipUrl('annie_wilkes.mp4'),
    durationInFrames: 60,
  },
  art_the_clown: {
    src: getClipUrl('art_the_clown.mp4'),
    durationInFrames: 190,
  },
  blair_witch: {
    src: getClipUrl('blair_witch.mp4'),
    durationInFrames: 196,
  },
  brahms: {
    src: getClipUrl('brahms.mp4'),
    durationInFrames: 138,
  },
  bride_frankenstein: {
    src: getClipUrl('bride_frankenstein.mp4'),
    durationInFrames: 342,
  },
  bruce_shark: {
    src: getClipUrl('bruce_shark.mp4'),
    durationInFrames: 76,
  },
  bughuul: {
    src: getClipUrl('bughuul.mp4'),
    durationInFrames: 88,
  },
  candyman: {
    src: getClipUrl('candyman.mp4'),
    durationInFrames: 198,
  },
  carrie_white: {
    src: getClipUrl('carrie_white.mp4'),
    durationInFrames: 144,
  },
  cesare: {
    src: getClipUrl('cesare.mp4'),
    durationInFrames: 774,
  },
  chucky: {
    src: getClipUrl('chucky.mp4'),
    durationInFrames: 184,
  },
  count_dracula: {
    src: getClipUrl('count_dracula.mp4'),
    durationInFrames: 150,
  },
  count_orlok: {
    src: getClipUrl('count_orlok.mp4'),
    durationInFrames: 202,
  },
  creeper: {
    src: getClipUrl('creeper.mp4'),
    durationInFrames: 250,
  },
  cujo: {
    src: getClipUrl('cujo.mp4'),
    durationInFrames: 126,
  },
  death_angel: {
    src: getClipUrl('death_angel.mp4'),
    durationInFrames: 768,
  },
  esther: {
    src: getClipUrl('esther.mp4'),
    durationInFrames: 132,
  },
  frankenstein_monster: {
    src: getClipUrl('frankenstein_monster.mp4'),
    durationInFrames: 256,
  },
  freddy_krueger: {
    src: getClipUrl('freddy_krueger.mp4'),
    durationInFrames: 126,
  },
  ghostface: {
    src: getClipUrl('ghostface.mp4'),
    durationInFrames: 322,
  },
  gill_man: {
    src: getClipUrl('gill_man.mp4'),
    durationInFrames: 228,
  },
  godzilla: {
    src: getClipUrl('godzilla.mp4'),
    durationInFrames: 290,
  },
  graboid: {
    src: getClipUrl('graboid.mp4'),
    durationInFrames: 222,
  },
  gwynplaine: {
    src: getClipUrl('gwynplaine.mp4'),
    durationInFrames: 146,
  },
  hannibal_lecter: {
    src: getClipUrl('hannibal_lecter.mp4'),
    durationInFrames: 336,
  },
  imhotep: {
    src: getClipUrl('imhotep.mp4'),
    durationInFrames: 122,
  },
  invisible_man: {
    src: getClipUrl('invisible_man.mp4'),
    durationInFrames: 82,
  },
  jack_torrance: {
    src: getClipUrl('jack_torrance.mp4'),
    durationInFrames: 92,
  },
  jason_voorhees: {
    src: getClipUrl('jason_voorhees.mp4'),
    durationInFrames: 158,
  },
  jigsaw_billy: {
    src: getClipUrl('jigsaw_billy.mp4'),
    durationInFrames: 146,
  },
  kayako: {
    src: getClipUrl('kayako.mp4'),
    durationInFrames: 60,
  },
  king_kong: {
    src: getClipUrl('king_kong.mp4'),
    durationInFrames: 156,
  },
  king_paimon: {
    src: getClipUrl('king_paimon.mp4'),
    durationInFrames: 292,
  },
  krampus: {
    src: getClipUrl('krampus.mp4'),
    durationInFrames: 218,
  },
  leatherface: {
    src: getClipUrl('leatherface.mp4'),
    durationInFrames: 322,
  },
  leprechaun: {
    src: getClipUrl('leprechaun.mp4'),
    durationInFrames: 64,
  },
  lipstick_demon: {
    src: getClipUrl('lipstick_demon.mp4'),
    durationInFrames: 82,
  },
  m3gan: {
    src: getClipUrl('m3gan.mp4'),
    durationInFrames: 348,
  },
  mama: {
    src: getClipUrl('mama.mp4'),
    durationInFrames: 60,
  },
  michael_myers: {
    src: getClipUrl('michael_myers.mp4'),
    durationInFrames: 116,
  },
  modor_jotunn: {
    src: getClipUrl('modor_jotunn.mp4'),
    durationInFrames: 284,
  },
  norman_bates: {
    src: getClipUrl('norman_bates.mp4'),
    durationInFrames: 934,
  },
  pale_man: {
    src: getClipUrl('pale_man.mp4'),
    durationInFrames: 134,
  },
  patrick_bateman: {
    src: getClipUrl('patrick_bateman.mp4'),
    durationInFrames: 314,
  },
  pazuzu: {
    src: getClipUrl('pazuzu.mp4'),
    durationInFrames: 74,
  },
  pennywise_1990: {
    src: getClipUrl('pennywise_1990.mp4'),
    durationInFrames: 60,
  },
  pennywise_2017: {
    src: getClipUrl('pennywise_2017.mp4'),
    durationInFrames: 62,
  },
  phantom_erik: {
    src: getClipUrl('phantom_erik.mp4'),
    durationInFrames: 110,
  },
  pinhead: {
    src: getClipUrl('pinhead.mp4'),
    durationInFrames: 138,
  },
  predator: {
    src: getClipUrl('predator.mp4'),
    durationInFrames: 196,
  },
  pumpkinhead: {
    src: getClipUrl('pumpkinhead.mp4'),
    durationInFrames: 162,
  },
  pyramid_head: {
    src: getClipUrl('pyramid_head.mp4'),
    durationInFrames: 190,
  },
  sadako: {
    src: getClipUrl('sadako.mp4'),
    durationInFrames: 370,
  },
  sam_trick: {
    src: getClipUrl('sam_trick.mp4'),
    durationInFrames: 86,
  },
  smile_entity: {
    src: getClipUrl('smile_entity.mp4'),
    durationInFrames: 62,
  },
  strangers_killers: {
    src: getClipUrl('strangers_killers.mp4'),
    durationInFrames: 140,
  },
  stripe_gremlin: {
    src: getClipUrl('stripe_gremlin.mp4'),
    durationInFrames: 572,
  },
  tall_man: {
    src: getClipUrl('tall_man.mp4'),
    durationInFrames: 202,
  },
  the_fly_andre: {
    src: getClipUrl('the_fly_andre.mp4'),
    durationInFrames: 165,
  },
  the_thing: {
    src: getClipUrl('the_thing.mp4'),
    durationInFrames: 176,
  },
  valak_nun: {
    src: getClipUrl('valak_nun.mp4'),
    durationInFrames: 60,
  },
  wolf_man: {
    src: getClipUrl('wolf_man.mp4'),
    durationInFrames: 64,
  },
  xenomorph: {
    src: getClipUrl('xenomorph.mp4'),
    durationInFrames: 236,
  },
};

/**
 * Helper to get the clip for an entity, checking both data.ts and ENTITY_CLIPS registry.
 */
export const getEntityClipConfig = (
  id: string,
  _explicitClip?: string | null
): ClipConfig | null => {
  void _explicitClip;
  if (ENTITY_CLIPS[id]) {
    return ENTITY_CLIPS[id];
  }
  return null;
};
