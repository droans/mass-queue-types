export enum PlayerFeature {
    POWER = "power",
    VOLUME_SET = "volume_set",
    VOLUME_MUTE = "volume_mute",
    PAUSE = "pause",
    SET_MEMBERS = "set_members",
    MULTI_DEVICE_DSP = "multi_device_dsp",
    SEEK = "seek",
    NEXT_PREVIOUS = "next_previous",
    PLAY_ANNOUNCEMENT = "play_announcement",
    ENQUEUE = "enqueue",
    SELECT_SOUND_MODE = "select_sound_mode",
    SELECT_SOURCE = "select_source",
    OPTIONS = "options",
    GAPLESS_PLAYBACK = "gapless_playback",
    GAPLESS_DIFFERENT_SAMPLERATE = "gapless_different_samplerate",
    PLAY_MEDIA = "play_media",
    UNKNOWN = "unknown",
}

export enum PlayerType {
    PLAYER = "player",
    MULTI_CHANNEL = "multi_channel",
    STEREO_PAIR = "stereo_pair",
    GROUP = "group",
    PROTOCOL = "protocol",
    DISPLAY = "display",
    VISUALIZER = "visualizer",
    LIGHT = "light",
    SOURCE = "source",
    CONTROLLER = "controller",
    UNKNOWN = "unknown",
}

export type ImageSize = `default` | `80px` | `160px` | `256px` | `512px` | `1024px`;
