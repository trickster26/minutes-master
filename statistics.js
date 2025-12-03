// statistics.js - Meeting Statistics & Analytics

class StatisticsManager {
    constructor() {
        this.stats = {
            totalMeetings: 0,
            totalMinutes: 0,
            totalTranscripts: 0,
            speakerStats: {},
            lastUpdated: null
        };
        this.loadStats();
    }

    /**
     * Load statistics from storage
     */
    async loadStats() {
        return new Promise((resolve) => {
            chrome.storage.local.get(['statistics'], (result) => {
                if (result.statistics) {
                    this.stats = result.statistics;
                }
                resolve(this.stats);
            });
        });
    }

    /**
     * Save statistics to storage
     */
    async saveStats() {
        return new Promise((resolve) => {
            this.stats.lastUpdated = new Date().toISOString();
            chrome.storage.local.set({ statistics: this.stats }, resolve);
        });
    }

    /**
     * Record a new meeting
     */
    async recordMeeting(transcript = [], durationMinutes = 0) {
        this.stats.totalMeetings++;
        this.stats.totalMinutes += durationMinutes;
        this.stats.totalTranscripts += transcript.length;

        // Update speaker statistics
        transcript.forEach(entry => {
            if (!this.stats.speakerStats[entry.speaker]) {
                this.stats.speakerStats[entry.speaker] = {
                    count: 0,
                    totalWords: 0
                };
            }
            this.stats.speakerStats[entry.speaker].count++;
            this.stats.speakerStats[entry.speaker].totalWords += entry.text.split(/\s+/).length;
        });

        await this.saveStats();
        return this.stats;
    }

    /**
     * Get total meetings count
     */
    getTotalMeetings() {
        return this.stats.totalMeetings;
    }

    /**
     * Get total time saved (assuming 10 minutes per meeting for manual notes)
     */
    getTimeSaved() {
        const minutesSavedPerMeeting = 10;
        const totalSaved = this.stats.totalMeetings * minutesSavedPerMeeting;

        if (totalSaved < 60) {
            return `${totalSaved} min`;
        } else {
            const hours = Math.floor(totalSaved / 60);
            const minutes = totalSaved % 60;
            return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
        }
    }

    /**
     * Get most active speaker
     */
    getMostActiveSpeaker() {
        const speakers = Object.entries(this.stats.speakerStats);
        if (speakers.length === 0) return 'N/A';

        const sorted = speakers.sort((a, b) => b[1].count - a[1].count);
        return sorted[0][0];
    }

    /**
     * Get speaker statistics
     */
    getSpeakerStats() {
        return this.stats.speakerStats;
    }

    /**
     * Get all statistics
     */
    getAllStats() {
        return {
            totalMeetings: this.getTotalMeetings(),
            totalMinutes: this.stats.totalMinutes,
            timeSaved: this.getTimeSaved(),
            averageMeetingLength: this.stats.totalMeetings > 0
                ? Math.round(this.stats.totalMinutes / this.stats.totalMeetings)
                : 0,
            totalTranscripts: this.stats.totalTranscripts,
            mostActiveSpeaker: this.getMostActiveSpeaker(),
            speakerCount: Object.keys(this.stats.speakerStats).length,
            lastUpdated: this.stats.lastUpdated
        };
    }

    /**
     * Reset all statistics
     */
    async resetStats() {
        this.stats = {
            totalMeetings: 0,
            totalMinutes: 0,
            totalTranscripts: 0,
            speakerStats: {},
            lastUpdated: null
        };
        await this.saveStats();
        return this.stats;
    }

    /**
     * Calculate meeting duration from transcript
     */
    calculateDuration(transcript) {
        if (!transcript || transcript.length < 2) return 0;

        try {
            const firstTime = transcript[0].time;
            const lastTime = transcript[transcript.length - 1].time;

            // Parse time strings (assuming format like "10:30:45 AM")
            const parseTime = (timeStr) => {
                const date = new Date();
                const [time, period] = timeStr.split(' ');
                const [hours, minutes, seconds] = time.split(':').map(Number);

                let hour24 = hours;
                if (period === 'PM' && hours !== 12) hour24 += 12;
                if (period === 'AM' && hours === 12) hour24 = 0;

                date.setHours(hour24, minutes, seconds || 0);
                return date;
            };

            const start = parseTime(firstTime);
            const end = parseTime(lastTime);
            const durationMs = end - start;
            const durationMinutes = Math.max(1, Math.round(durationMs / 1000 / 60));

            return durationMinutes;
        } catch (error) {
            console.error('Error calculating duration:', error);
            return 0;
        }
    }

    /**
     * Format duration for display
     */
    formatDuration(minutes) {
        if (minutes < 60) {
            return `${minutes} min`;
        } else {
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
        }
    }
}

// Export for use in other scripts
window.StatisticsManager = StatisticsManager;
