
import {
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    CommandInteraction,
    EmbedBuilder,
} from 'discord.js';
import { SunoClip } from './SunoClip';
import { Loggers } from '@pekno/simple-discordbot';

export class SunoClipList {
    id: string;
    title: string;
    image_url: string;
    num_total_results: number;
    current_page: number;
    clips: SunoClip[];
    embedIcon: string = '🎵';

    get click_url(): string {
        return '';
    }

    get display_clips(): SunoClip[] {
        return this.clips ?? [];
    }

    sendPaginatedDiscordResponse = async (
        interaction: CommandInteraction
    ): Promise<void> => {
        const clips = this.display_clips ?? [];
        const embed = new EmbedBuilder()
            .setTitle(`${this.embedIcon} ${this.title}`)
            .setURL(this.click_url)
            .setThumbnail(this.image_url)
            .setDescription(
                clips.map((clip) => clip.buildEmbedFieldList().value).join('\n')
            );

        Loggers.get().info(`CLIP_LIST : Sending ${clips.length} clips`);

        await interaction.reply({
            embeds: [embed],
            ephemeral: true,
        });
    };

    constructor() {
        this.clips = [];
    }
}
