"""
Seed script for the Course Registration Portal.

HOW TO RUN (from the backend folder, with venv active):
    Get-Content seed.py | python manage.py shell

Each student gets:
  3-4 accepted, 1-2 pending, 1-2 rejected
This makes courses look populated and admin panel demo-ready.
"""

import random
from django.contrib.auth.models import User
from api.models import Course, Registration

Registration.objects.all().delete()
Course.objects.all().delete()
User.objects.filter(username__startswith="25b03").delete()
User.objects.filter(username="admin@iitb.ac.in").delete()

print("Old data cleared.")

admin = User.objects.create_user(
    username="admin@iitb.ac.in",
    password="admin",
    first_name="Admin",
)
admin.is_staff = True
admin.is_superuser = True
admin.save()
print("Admin created: admin@iitb.ac.in / admin")

first_names = [
    "Aarav", "Aditi", "Arjun", "Ananya", "Dev", "Diya", "Ishaan", "Ishika",
    "Kabir", "Kavya", "Krish", "Maya", "Neel", "Nisha", "Om", "Priya",
    "Rahul", "Riya", "Rohan", "Saanvi", "Sai", "Samaira", "Shaurya", "Tara",
    "Vihaan", "Zara", "Aanya", "Aryan", "Avni", "Dhruv", "Esha", "Karan",
    "Meera", "Nikhil", "Pari", "Reyansh", "Saira", "Tanvi", "Varun", "Yash",
    "Aisha", "Aman", "Anika", "Ayaan", "Kiara", "Lakshmi", "Manav", "Pooja",
    "Siddharth", "Sneha",
]

last_names = [
    "Sharma", "Verma", "Patel", "Singh", "Iyer", "Nair", "Kapoor", "Mehta",
    "Reddy", "Gupta", "Joshi", "Desai", "Krishnan", "Banerjee", "Kulkarni",
    "Bhat", "Rao", "Pillai", "Kumar", "Agarwal", "Bose", "Chakraborty",
    "Dutta", "Ghosh", "Mukherjee", "Mishra", "Pandey", "Saxena", "Trivedi",
    "Yadav", "Chopra", "Malhotra", "Khanna", "Tandon", "Bedi", "Goel",
    "Jain", "Bhatt", "Menon", "Subramanian", "Naidu", "Shetty",
    "Hegde", "Kamath", "Pai", "Krishnamurthy", "Iyengar", "Acharya",
    "Prasad", "Choudhary",
]

students = []
for i, n in enumerate(range(301, 351)):
    roll = "25b0" + str(n)
    email = roll + "@iitb.ac.in"
    user = User.objects.create_user(
        username=email,
        password=roll,
        first_name=first_names[i],
        last_name=last_names[i],
    )
    students.append(user)

print(str(len(students)) + " students created (25b0301 .. 25b0350)")

branches = {
    "Computer Science": "CS",
    "Mathematics": "MA",
    "Electrical": "EE",
    "Chemical": "CH",
    "Mechanical": "ME",
    "Aerospace": "AE",
    "Civil": "CE",
}

titles = {
    "Computer Science": [
        "Introduction to Computer Science", "Data Structures and Algorithms",
        "Operating Systems", "Database Management Systems",
        "Computer Networks", "Machine Learning",
    ],
    "Mathematics": [
        "Linear Algebra", "Real Analysis", "Probability and Statistics",
        "Differential Equations", "Numerical Methods", "Discrete Mathematics",
    ],
    "Electrical": [
        "Signals and Systems", "Digital Electronics", "Control Systems",
        "Power Systems", "Electromagnetic Theory", "Communication Systems",
    ],
    "Chemical": [
        "Chemical Thermodynamics", "Fluid Mechanics", "Heat Transfer",
        "Mass Transfer", "Reaction Engineering", "Process Control",
    ],
    "Mechanical": [
        "Engineering Mechanics", "Thermodynamics", "Fluid Dynamics",
        "Machine Design", "Manufacturing Processes", "Heat and Mass Transfer",
    ],
    "Aerospace": [
        "Introduction to Aerospace", "Aerodynamics", "Flight Mechanics",
        "Propulsion", "Aircraft Structures", "Spacecraft Dynamics",
    ],
    "Civil": [
        "Structural Analysis", "Geotechnical Engineering", "Fluid Mechanics",
        "Surveying", "Transportation Engineering", "Environmental Engineering",
    ],
}

instructors = [
    "Prof. R. Iyer", "Prof. S. Nair", "Prof. M. Banerjee", "Prof. A. Kulkarni",
    "Prof. P. Sharma", "Prof. D. Mehta", "Prof. K. Reddy", "Prof. V. Joshi",
    "Prof. N. Gupta", "Prof. T. Krishnan",
]

schedules = [
    "Mon/Wed 09:00-10:30", "Tue/Thu 11:00-12:30", "Mon/Wed 14:00-15:30",
    "Tue/Thu 14:00-15:30", "Mon/Wed/Fri 08:30-09:30", "Tue/Thu 16:00-17:30",
]

all_courses = []
for branch, prefix in branches.items():
    for i in range(6):
        code = prefix + str(101 + i * 100)
        course = Course.objects.create(
            code=code,
            title=titles[branch][i],
            description=(
                "This course covers the fundamental concepts and practical "
                "applications of " + titles[branch][i] + ". Students will "
                "engage with theory, problem solving, and hands-on work "
                "relevant to the " + branch + " discipline."
            ),
            instructor=random.choice(instructors),
            schedule=random.choice(schedules),
            branch=branch,
            seat_limit=random.choice([20, 25, 28, 30, 32, 35]),
            credits=random.choice([4, 6, 6, 8]),
        )
        all_courses.append(course)

print(str(len(all_courses)) + " courses created (6 per branch x 7 branches)")

reg_count = 0
for student in students:
    accepted_n = random.randint(3, 4)
    pending_n = random.randint(1, 2)
    rejected_n = random.randint(1, 2)
    total = accepted_n + pending_n + rejected_n
    chosen = random.sample(all_courses, total)
    statuses = ["accepted"] * accepted_n + ["pending"] * pending_n + ["rejected"] * rejected_n
    for course, status in zip(chosen, statuses):
        Registration.objects.create(user=student, course=course, status=status)
        reg_count += 1

print(str(reg_count) + " registrations created")
print("--------------------------------------------------")
print("SEED COMPLETE")
print("Admin login   : admin@iitb.ac.in / admin")
print("Student login : 25b0325@iitb.ac.in / 25b0325")
print("--------------------------------------------------")