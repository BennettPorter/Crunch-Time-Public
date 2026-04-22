/*
 * These are the list of course subjects that are used for this project, along with the associated course examples that are associated with the classes.
*/


export enum C_Subject { 
    COMP = "COMP", 
    CHEM = "CHEM", 
    ECON = "ECON", 
    EECE = "EECE", 
    ENGL = "ENGL", 
    HIST = "HIST", 
    MATH = "MATH", 
    MECH = "MECH",
}

export interface C_Filters {
    subjects: C_Subject[];
    dateRange?: {
        startDate?: Date;
        endDate?: Date;
    };
}

export const Courses = {
    computing_1: {
        subject: C_Subject.COMP,
        name: "Computing I",
    },
    computing_2: {
        subject: C_Subject.COMP,
        name: "Computing II",
    },
    computing_3: {
        subject: C_Subject.COMP,
        name: "Computing III",
    },
    computing_4: {
        subject: C_Subject.COMP,
        name: "Computing IV",
    },
    assembly: {
        subject: C_Subject.COMP,
        name: "Assembly Level Programming",
    },
    operating_systems: {
        subject: C_Subject.COMP,
        name: "Operating Systems",
    },
    logic_design: {
        subject: C_Subject.EECE,
        name: "Logic Design",
    },
}
