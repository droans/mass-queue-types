interface baseEventData {
    type: string;
}

interface baseEvent {
    event_type: string;
}

export interface queueUpdatedEventData extends baseEventData {
    type: `queue_updated`;
    object_id: string;
    data: {
        queue_id: string;
        active: boolean;
        display_name: string;
        available: boolean;
        items: number;
        shuffle_enabled: boolean;
        repeat_mode: "all" | "one" | "off"
        crossfade_enabled: false
        autoplay_enabled: false
        overlay_enabled: false
        overlay_source: null
        overlay_volume: 100
        smart_fades_active: false
        crossfade_available: true
        smart_shuffle_active: false
        current_index: 7
        index_in_buffer: 6
        last_locked_index: 7
        ended: false
        elapsed_time: 0
        elapsed_time_last_updated: 1796823480.586657
    }
}

export interface queueUpdatedEvent extends baseEvent {
    event_type: `mass_queue`;
    data: queueUpdatedEventData;
}
