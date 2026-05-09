using DevExpressAPI.Models;

namespace DevExpressAPI.Data;

public static class SeedData
{
    public static void Initialize(AppDbContext context)
    {
        if (context.Employees.Any()) return;

        var departments = new[] { "Engineering", "Marketing", "Sales", "HR", "Finance", "Support" };
        var positions = new[] { "Manager", "Senior Developer", "Developer", "Junior Developer", "Team Lead", "Analyst", "Designer" };
        var cities = new[] { "Cairo", "Alexandria", "Giza", "Riyadh", "Dubai", "Amman", "Beirut", "Istanbul" };
        var countries = new[] { "Egypt", "Saudi Arabia", "UAE", "Jordan", "Lebanon", "Turkey" };
        var firstNames = new[] { "Ahmed", "Mohamed", "Ali", "Omar", "Hassan", "Youssef", "Khaled", "Mahmoud", "Tarek", "Amr",
                                  "Fatma", "Sara", "Nour", "Mona", "Hana", "Layla", "Dina", "Rania", "Yasmin", "Mariam" };
        var lastNames = new[] { "Hassan", "Ibrahim", "Ali", "Mohamed", "Mahmoud", "Youssef", "Khaled", "Salem", "Nasser", "Farouk" };

        var rng = new Random(42);

        // Seed Employees
        var employees = new List<Employee>();
        for (int i = 1; i <= 100; i++)
        {
            employees.Add(new Employee
            {
                Id = i,
                FirstName = firstNames[rng.Next(firstNames.Length)],
                LastName = lastNames[rng.Next(lastNames.Length)],
                Email = $"employee{i}@company.com",
                Phone = $"+20-1{rng.Next(10):D1}-{rng.Next(1000000, 9999999)}",
                Department = departments[rng.Next(departments.Length)],
                Position = positions[rng.Next(positions.Length)],
                HireDate = DateTime.Now.AddDays(-rng.Next(365, 3650)),
                Salary = Math.Round((decimal)(rng.NextDouble() * 50000 + 10000), 2),
                IsActive = rng.Next(10) > 1,
                City = cities[rng.Next(cities.Length)],
                Country = countries[rng.Next(countries.Length)]
            });
        }
        context.Employees.AddRange(employees);

        // Seed Orders
        var products = new[] { "Laptop", "Phone", "Tablet", "Monitor", "Keyboard", "Mouse", "Headset", "Camera", "Printer", "Router" };
        var statuses = new[] { "Pending", "Processing", "Shipped", "Delivered", "Cancelled" };
        var customerNames = new[] { "TechCorp", "DataSoft", "CloudNet", "InfoSys", "WebPro", "CodeBase", "NetStar", "DigiMark" };

        var orders = new List<Order>();
        for (int i = 1; i <= 200; i++)
        {
            var qty = rng.Next(1, 50);
            var price = Math.Round((decimal)(rng.NextDouble() * 2000 + 50), 2);
            var orderDate = DateTime.Now.AddDays(-rng.Next(1, 365));
            orders.Add(new Order
            {
                Id = i,
                CustomerName = customerNames[rng.Next(customerNames.Length)],
                OrderDate = orderDate,
                ShipDate = rng.Next(3) > 0 ? orderDate.AddDays(rng.Next(1, 14)) : null,
                Status = statuses[rng.Next(statuses.Length)],
                TotalAmount = qty * price,
                ShipCity = cities[rng.Next(cities.Length)],
                ShipCountry = countries[rng.Next(countries.Length)],
                ProductName = products[rng.Next(products.Length)],
                Quantity = qty,
                UnitPrice = price
            });
        }
        context.Orders.AddRange(orders);

        // Seed Appointments
        var appointmentTexts = new[] { "Team Meeting", "Client Call", "Code Review", "Sprint Planning", "Design Review",
                                        "1:1 Meeting", "Training Session", "Demo", "Interview", "Workshop" };
        var appointments = new List<Appointment>();
        for (int i = 1; i <= 30; i++)
        {
            var start = DateTime.Now.Date.AddDays(rng.Next(-7, 14)).AddHours(rng.Next(8, 17));
            appointments.Add(new Appointment
            {
                Id = i,
                Text = appointmentTexts[rng.Next(appointmentTexts.Length)],
                Description = $"Appointment details for event {i}",
                StartDate = start,
                EndDate = start.AddHours(rng.Next(1, 3)),
                AllDay = rng.Next(10) == 0
            });
        }
        context.Appointments.AddRange(appointments);

        // Seed Sales Data
        var categories = new[] { "Electronics", "Software", "Services", "Hardware", "Cloud" };
        var regions = new[] { "Middle East", "North Africa", "Gulf", "Levant", "Europe" };
        var salesProducts = new[] { "ERP System", "CRM Tool", "Analytics Suite", "Cloud Hosting",
                                     "Mobile App", "Web Platform", "Security Suite", "AI Engine" };

        var sales = new List<SalesData>();
        int salesId = 1;
        for (int year = 2022; year <= 2025; year++)
        {
            for (int month = 1; month <= 12; month++)
            {
                foreach (var cat in categories)
                {
                    sales.Add(new SalesData
                    {
                        Id = salesId++,
                        Category = cat,
                        Product = salesProducts[rng.Next(salesProducts.Length)],
                        Amount = Math.Round((decimal)(rng.NextDouble() * 100000 + 5000), 2),
                        Quantity = rng.Next(10, 500),
                        Year = year,
                        Month = month,
                        Region = regions[rng.Next(regions.Length)]
                    });
                }
            }
        }
        context.Sales.AddRange(sales);

        // Seed TreeItems (file system-like structure)
        context.TreeItems.AddRange(
            new TreeItem { Id = 1, ParentId = null, Text = "Company", Expanded = true, HasItems = true, Icon = "folder" },
            new TreeItem { Id = 2, ParentId = 1, Text = "Engineering", Expanded = false, HasItems = true, Icon = "folder" },
            new TreeItem { Id = 3, ParentId = 1, Text = "Marketing", Expanded = false, HasItems = true, Icon = "folder" },
            new TreeItem { Id = 4, ParentId = 1, Text = "Sales", Expanded = false, HasItems = true, Icon = "folder" },
            new TreeItem { Id = 5, ParentId = 2, Text = "Frontend Team", HasItems = true, Icon = "group" },
            new TreeItem { Id = 6, ParentId = 2, Text = "Backend Team", HasItems = true, Icon = "group" },
            new TreeItem { Id = 7, ParentId = 2, Text = "DevOps Team", HasItems = false, Icon = "group" },
            new TreeItem { Id = 8, ParentId = 3, Text = "Content Team", HasItems = false, Icon = "group" },
            new TreeItem { Id = 9, ParentId = 3, Text = "Design Team", HasItems = false, Icon = "group" },
            new TreeItem { Id = 10, ParentId = 4, Text = "Enterprise Sales", HasItems = false, Icon = "group" },
            new TreeItem { Id = 11, ParentId = 4, Text = "SMB Sales", HasItems = false, Icon = "group" },
            new TreeItem { Id = 12, ParentId = 5, Text = "Angular Developers", HasItems = false, Icon = "user" },
            new TreeItem { Id = 13, ParentId = 5, Text = "React Developers", HasItems = false, Icon = "user" },
            new TreeItem { Id = 14, ParentId = 6, Text = ".NET Developers", HasItems = false, Icon = "user" },
            new TreeItem { Id = 15, ParentId = 6, Text = "Node.js Developers", HasItems = false, Icon = "user" }
        );

        context.SaveChanges();
    }
}
