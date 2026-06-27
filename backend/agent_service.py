CATEGORY_RULES = [
    {
        "keywords": ["ac", "hvac", "air conditioning", "heat", "temperature"],
        "category": "Facilities Maintenance",
        "assigned_unit": "HVAC",
    },
    {
        "keywords": ["clean", "trash", "spill", "restroom"],
        "category": "Custodial",
        "assigned_unit": "Cleaning Services",
    },
    {
        "keywords": ["light", "electrical", "power", "outlet"],
        "category": "Electrical",
        "assigned_unit": "Electrical Maintenance",
    },
    {
        "keywords": ["water", "leak", "pipe", "plumbing"],
        "category": "Plumbing",
        "assigned_unit": "Plumbing Maintenance",
    },
]

DEFAULTS = {
    "category": "General Services",
    "assigned_unit": "Operations",
    "priority": "Medium",
}

URGENT_KEYWORDS = ["fire", "safety", "flood", "hazard"]


def classify_request(description: str, urgency: str) -> dict:
    text = description.lower()

    category = DEFAULTS["category"]
    assigned_unit = DEFAULTS["assigned_unit"]
    priority = DEFAULTS["priority"]

    for rule in CATEGORY_RULES:
        if any(word in text for word in rule["keywords"]):
            category = rule["category"]
            assigned_unit = rule["assigned_unit"]
            break

    if urgency.lower() == "urgent" or any(word in text for word in URGENT_KEYWORDS):
        priority = "High"
    elif urgency.lower() == "low":
        priority = "Low"

    return {
        "category": category,
        "priority": priority,
        "assigned_unit": assigned_unit,
        "reason": f"Classified based on urgency='{urgency}' and keywords in the request description.",
    }
