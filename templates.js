// templates.js - Summary Template Management

class TemplateManager {
    constructor() {
        this.templates = this.getDefaultTemplates();
        this.loadCustomTemplates();
    }

    /**
     * Get default templates
     */
    getDefaultTemplates() {
        return {
            'meeting-minutes': {
                name: 'Meeting Minutes',
                description: 'Professional meeting minutes format',
                prompt: `You are a professional meeting minute taker.
Summarize the following meeting transcript in a formal meeting minutes format.

Output format:
## Meeting Minutes

**Date:** {{DATE}}
**Duration:** {{DURATION}}

### Attendees
{{ATTENDEES}}

### Key Discussion Points
- Point 1
- Point 2
- Point 3

### Decisions Made
- Decision 1
- Decision 2

### Action Items
- [ ] Action item 1 (Responsible: Person)
- [ ] Action item 2 (Responsible: Person)

### Next Steps
- Next step 1
- Next step 2

Transcript:
{{TRANSCRIPT}}`
            },
            'action-items': {
                name: 'Action Items Focus',
                description: 'Emphasizes tasks and action items',
                prompt: `You are a task-focused meeting summarizer.
Extract and organize all action items and tasks from the following meeting transcript.

Output format:
## Action Items Summary

### Immediate Actions (This Week)
- [ ] Task 1 - Assigned to: [Person]
- [ ] Task 2 - Assigned to: [Person]

### Follow-up Tasks
- [ ] Task 1 - Assigned to: [Person]
- [ ] Task 2 - Assigned to: [Person]

### Decisions & Agreements
- Decision 1
- Decision 2

### Key Takeaways
- Takeaway 1
- Takeaway 2

Transcript:
{{TRANSCRIPT}}`
            },
            'brief-summary': {
                name: 'Brief Summary',
                description: 'Concise executive summary',
                prompt: `You are an executive summary writer.
Create a brief, high-level summary of the following meeting transcript.
Keep it concise and focus on the most important points.

Output format:
## Executive Summary

### Overview
[2-3 sentence overview of the meeting]

### Key Points
- Point 1
- Point 2
- Point 3

### Action Items
- [ ] Item 1
- [ ] Item 2

Transcript:
{{TRANSCRIPT}}`
            },
            'detailed-notes': {
                name: 'Detailed Notes',
                description: 'Comprehensive meeting notes',
                prompt: `You are a detailed meeting note-taker.
Create comprehensive notes from the following meeting transcript.
Include all important details, discussions, and context.

Output format:
## Detailed Meeting Notes

### Meeting Context
**Date:** {{DATE}}
**Duration:** {{DURATION}}

### Discussion Summary
[Detailed summary of discussions, organized by topic]

#### Topic 1
- Discussion point 1
- Discussion point 2

#### Topic 2
- Discussion point 1
- Discussion point 2

### Key Decisions
1. Decision 1 with rationale
2. Decision 2 with rationale

### Action Items
- [ ] Detailed action item 1
- [ ] Detailed action item 2

### Questions & Concerns
- Question/concern 1
- Question/concern 2

### Follow-up Required
- Follow-up item 1
- Follow-up item 2

Transcript:
{{TRANSCRIPT}}`
            },
            'standup': {
                name: 'Daily Standup',
                description: 'Format for daily standup meetings',
                prompt: `You are a scrum master organizing standup notes.
Summarize this standup meeting transcript in the standard standup format.

Output format:
## Daily Standup - {{DATE}}

### What was completed
- Item 1 (Person)
- Item 2 (Person)

### What's in progress
- Item 1 (Person)
- Item 2 (Person)

### Blockers & Issues
- Blocker 1 (Person)
- Blocker 2 (Person)

### Action Items
- [ ] Action 1
- [ ] Action 2

Transcript:
{{TRANSCRIPT}}`
            }
        };
    }

    /**
     * Load custom templates from storage
     */
    async loadCustomTemplates() {
        return new Promise((resolve) => {
            chrome.storage.local.get(['customTemplates'], (result) => {
                if (result.customTemplates) {
                    this.templates = { ...this.templates, ...result.customTemplates };
                }
                resolve();
            });
        });
    }

    /**
     * Get all templates
     */
    getAllTemplates() {
        return this.templates;
    }

    /**
     * Get a specific template
     */
    getTemplate(templateId) {
        return this.templates[templateId] || null;
    }

    /**
     * Save a custom template
     */
    async saveCustomTemplate(templateId, templateData) {
        return new Promise((resolve, reject) => {
            chrome.storage.local.get(['customTemplates'], (result) => {
                const customTemplates = result.customTemplates || {};
                customTemplates[templateId] = {
                    ...templateData,
                    custom: true,
                    createdAt: new Date().toISOString()
                };

                chrome.storage.local.set({ customTemplates }, () => {
                    this.templates[templateId] = customTemplates[templateId];
                    resolve(customTemplates[templateId]);
                });
            });
        });
    }

    /**
     * Delete a custom template
     */
    async deleteCustomTemplate(templateId) {
        return new Promise((resolve, reject) => {
            chrome.storage.local.get(['customTemplates'], (result) => {
                const customTemplates = result.customTemplates || {};

                if (!customTemplates[templateId]) {
                    reject(new Error('Template not found or is a default template'));
                    return;
                }

                delete customTemplates[templateId];
                delete this.templates[templateId];

                chrome.storage.local.set({ customTemplates }, () => {
                    resolve();
                });
            });
        });
    }

    /**
     * Generate prompt from template with variable substitution
     */
    generatePrompt(templateId, variables = {}) {
        const template = this.getTemplate(templateId);
        if (!template) {
            throw new Error(`Template not found: ${templateId}`);
        }

        let prompt = template.prompt;

        // Default variables
        const defaults = {
            DATE: new Date().toLocaleString(),
            DURATION: 'N/A',
            ATTENDEES: 'Not specified',
            TRANSCRIPT: ''
        };

        const allVars = { ...defaults, ...variables };

        // Replace all variables
        Object.keys(allVars).forEach(key => {
            const regex = new RegExp(`{{${key}}}`, 'g');
            prompt = prompt.replace(regex, allVars[key]);
        });

        return prompt;
    }

    /**
     * Get template list for UI
     */
    getTemplateList() {
        return Object.keys(this.templates).map(id => ({
            id,
            name: this.templates[id].name,
            description: this.templates[id].description,
            custom: this.templates[id].custom || false
        }));
    }
}

// Export for use in other scripts
window.TemplateManager = TemplateManager;
