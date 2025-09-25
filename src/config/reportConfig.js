export const awardLevelField = {
    labelKey: 'report.fields.awardLevel',
    type: 'select',
    // 选项值用代码，report.options.awardLevel.*
    options: [
        { value: 'special', labelKey: 'report.options.awardLevel.special' },
        { value: 'first',   labelKey: 'report.options.awardLevel.first' },
        { value: 'second',  labelKey: 'report.options.awardLevel.second' },
        { value: 'third',   labelKey: 'report.options.awardLevel.third' },
        { value: 'merit',   labelKey: 'report.options.awardLevel.merit' }
    ]
}

export const reportConfig = {
    meta: {
        titleKey: 'report.title'
    },
    competition: {
        labelKey: 'report.categories.competition',
        level3Options: [
            { value: 'T', labelKey: 'report.levels.T' },
            { value: 'A', labelKey: 'report.levels.A' },
            { value: 'C', labelKey: 'report.levels.C' }
        ],
        form: {
            T: [
                {
                    labelKey: 'report.fields.eventName',
                    type: 'select',
                    options: [
                        { value: 'tzb',          labelKey: 'report.options.events.tzb' },
                        { value: 'internetPlus', labelKey: 'report.options.events.internetPlus' }
                    ]
                },
                {
                    labelKey: 'report.fields.raceType',
                    type: 'select',
                    options: [
                        { value: 'national',   labelKey: 'report.options.raceType.national' },
                        { value: 'provincial', labelKey: 'report.options.raceType.provincial' }
                    ]
                },
                awardLevelField
            ],
            A: [
                {
                    labelKey: 'report.fields.eventName',
                    type: 'select',
                    options: [
                        { value: 'mcm', labelKey: 'report.options.events.mcm' }
                    ]
                },
                {
                    labelKey: 'report.fields.raceType',
                    type: 'select',
                    options: [
                        { value: 'national',   labelKey: 'report.options.raceType.national' },
                        { value: 'provincial', labelKey: 'report.options.raceType.provincial' }
                    ]
                },
                awardLevelField
            ],
            C: [
                {
                    labelKey: 'report.fields.eventName',
                    type: 'select',
                    options: [
                        { value: 'english', labelKey: 'report.options.events.english' }
                    ]
                },
                {
                    labelKey: 'report.fields.raceType',
                    type: 'select',
                    options: [
                        { value: 'national',   labelKey: 'report.options.raceType.national' },
                        { value: 'provincial', labelKey: 'report.options.raceType.provincial' }
                    ]
                },
                awardLevelField
            ]
        }
    },

    paper: {
        labelKey: 'report.categories.paper',
        level3Options: [
            { value: 'sci',  labelKey: 'report.levels.sci'  },
            { value: 'ei',   labelKey: 'report.levels.ei'   },
            { value: 'core', labelKey: 'report.levels.core' }
        ],
        form: {
            sci: [
                { labelKey: 'report.fields.paperTitle', type: 'input' },
                { labelKey: 'report.fields.journal',    type: 'input' },
                {
                    labelKey: 'report.fields.partition', type: 'select',
                    options: [
                        { value: 'q1', labelKey: 'report.options.partition.q1' },
                        { value: 'q2', labelKey: 'report.options.partition.q2' },
                        { value: 'q3', labelKey: 'report.options.partition.q3' },
                        { value: 'q4', labelKey: 'report.options.partition.q4' }
                    ]
                }
            ],
            ei: [
                { labelKey: 'report.fields.paperTitle', type: 'input' },
                { labelKey: 'report.fields.conference', type: 'input' }
            ],
            core: [
                { labelKey: 'report.fields.paperTitle', type: 'input' },
                { labelKey: 'report.fields.journal',    type: 'input' }
            ]
        }
    },

    grant: {
        labelKey: 'report.categories.grant',
        level3Options: [
            { value: 'nsfc',  labelKey: 'report.levels.nsfc'  },
            { value: 'prov',  labelKey: 'report.levels.prov'  },
            { value: 'school',labelKey: 'report.levels.school'}
        ],
        form: {
            nsfc: [
                { labelKey: 'report.fields.projectName', type: 'input' },
                { labelKey: 'report.fields.grantNo',     type: 'input' }
            ],
            prov: [
                { labelKey: 'report.fields.projectName', type: 'input' },
                { labelKey: 'report.fields.sponsor',     type: 'input' }
            ],
            school: [
                { labelKey: 'report.fields.projectName', type: 'input' }
            ]
        }
    }
}
