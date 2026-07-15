class DomainChatbot {
    constructor() {
        this.knowledgeBase = {
            admission: "Admissions are open from June to August.",
            courses: "We offer B.Tech, BCA, B.Sc, MBA, and MCA.",
            fees: "The annual fee ranges from ₹50,000 to ₹1,50,000.",
            library: "The library is open from 8:00 AM to 8:00 PM.",
            hostel: "Hostel facilities are available for boys and girls.",
            contact: "Contact us at support@university.edu."
        };
    }

    getResponse(query) {
        query = query.toLowerCase();

        for (let key in this.knowledgeBase) {
            if (query.includes(key)) {
                return this.knowledgeBase[key];
            }
        }

        return "Sorry, I don't have information about that.";
    }
}

module.exports = DomainChatbot;