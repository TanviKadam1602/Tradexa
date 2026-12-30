require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");

const { authMiddleware } = require("./middleware/authMiddleware");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://tradexa-frontend-vcx4.onrender.com",
        "https://tradexa-dashboard-554v.onrender.com"
    ],
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// app.get("/addHoldings", async (req, res) => {
//   let tempHoldings = [
//     {
//       name: "BHARTIARTL",
//       qty: 2,
//       avg: 538.05,
//       price: 541.15,
//       net: "+0.58%",
//       day: "+2.99%",
//     },
//     {
//       name: "HDFCBANK",
//       qty: 2,
//       avg: 1383.4,
//       price: 1522.35,
//       net: "+10.04%",
//       day: "+0.11%",
//     },
//     {
//       name: "HINDUNILVR",
//       qty: 1,
//       avg: 2335.85,
//       price: 2417.4,
//       net: "+3.49%",
//       day: "+0.21%",
//     },
//     {
//       name: "INFY",
//       qty: 1,
//       avg: 1350.5,
//       price: 1555.45,
//       net: "+15.18%",
//       day: "-1.60%",
//       isLoss: true,
//     },
//     {
//       name: "ITC",
//       qty: 5,
//       avg: 202.0,
//       price: 207.9,
//       net: "+2.92%",
//       day: "+0.80%",
//     },
//     {
//       name: "KPITTECH",
//       qty: 5,
//       avg: 250.3,
//       price: 266.45,
//       net: "+6.45%",
//       day: "+3.54%",
//     },
//     {
//       name: "M&M",
//       qty: 2,
//       avg: 809.9,
//       price: 779.8,
//       net: "-3.72%",
//       day: "-0.01%",
//       isLoss: true,
//     },
//     {
//       name: "RELIANCE",
//       qty: 1,
//       avg: 2193.7,
//       price: 2112.4,
//       net: "-3.71%",
//       day: "+1.44%",
//     },
//     {
//       name: "SBIN",
//       qty: 4,
//       avg: 324.35,
//       price: 430.2,
//       net: "+32.63%",
//       day: "-0.34%",
//       isLoss: true,
//     },
//     {
//       name: "SGBMAY29",
//       qty: 2,
//       avg: 4727.0,
//       price: 4719.0,
//       net: "-0.17%",
//       day: "+0.15%",
//     },
//     {
//       name: "TATAPOWER",
//       qty: 5,
//       avg: 104.2,
//       price: 124.15,
//       net: "+19.15%",
//       day: "-0.24%",
//       isLoss: true,
//     },
//     {
//       name: "TCS",
//       qty: 1,
//       avg: 3041.7,
//       price: 3194.8,
//       net: "+5.03%",
//       day: "-0.25%",
//       isLoss: true,
//     },
//     {
//       name: "WIPRO",
//       qty: 4,
//       avg: 489.3,
//       price: 577.75,
//       net: "+18.08%",
//       day: "+0.32%",
//     },
//   ];

//   tempHoldings.forEach((item) => {
//     let newHolding = new HoldingsModel({
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//     });

//     newHolding.save();
//   });
//   res.send("Done!");
// });

// app.get("/addPositions", async (req, res) => {
//   let tempPositions = [
//     {
//       product: "CNC",
//       name: "EVEREADY",
//       qty: 2,
//       avg: 316.27,
//       price: 312.35,
//       net: "+0.58%",
//       day: "-1.24%",
//       isLoss: true,
//     },
//     {
//       product: "CNC",
//       name: "JUBLFOOD",
//       qty: 1,
//       avg: 3124.75,
//       price: 3082.65,
//       net: "+10.04%",
//       day: "-1.35%",
//       isLoss: true,
//     },
//   ];

//   tempPositions.forEach((item) => {
//     let newPosition = new PositionsModel({
//       product: item.product,
//       name: item.name,
//       qty: item.qty,
//       avg: item.avg,
//       price: item.price,
//       net: item.net,
//       day: item.day,
//       isLoss: item.isLoss,
//     });

//     newPosition.save();
//   });
//   res.send("Done!");
// });

app.get("/allHoldings", authMiddleware, async (req, res) => {
  try {
    let allHoldings = await HoldingsModel.find({
      userId: req.user.id,
    });

    res.json(allHoldings);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching holdings" });
  }
});

app.get("/allPositions", authMiddleware, async (req, res) => {
  try {
    let allPositions = await PositionsModel.find({
      userId: req.user.id,
    });

    res.json(allPositions);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching positions" });
  }
});



app.post("/newOrder", authMiddleware, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const userId = req.user.id;

    // 1. Validate input
    if (
      !name ||
      qty === undefined ||
      price === undefined ||
      !["BUY", "SELL"].includes(mode)
    ) {
      return res.status(400).json({
        message: "Invalid order details",
      });
    }

    const quantity = Number(qty);
    const stockPrice = Number(price);

    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(stockPrice) ||
      quantity <= 0 ||
      stockPrice <= 0
    ) {
      return res.status(400).json({
        message: "Quantity and price must be positive numbers",
      });
    }

    // 2. Calculate transaction amount
    const totalAmount = quantity * stockPrice;

    // 3. Find logged-in user
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // 4. Find user's holding
    let holding = await HoldingsModel.findOne({
      name,
      userId,
    });

    // 5. BUY logic
    if (mode === "BUY") {

      // Check available balance
      if (user.balance < totalAmount) {
        return res.status(400).json({
          message: `Insufficient funds. Available balance: ₹${user.balance}`,
        });
      }

      if (holding) {
        const newQty = holding.qty + quantity;

        const newAvg =
          (holding.qty * holding.avg + quantity * stockPrice) / newQty;

        holding.qty = newQty;
        holding.avg = newAvg;
        holding.price = stockPrice;

        await holding.save();

      } else {
        holding = new HoldingsModel({
          name,
          qty: quantity,
          avg: stockPrice,
          price: stockPrice,
          net: "0%",
          day: "0%",
          userId,
        });

        await holding.save();
      }

      // Deduct money after successful holding update
      user.balance -= totalAmount;
      await user.save();
    }

    // 6. SELL logic
    else if (mode === "SELL") {

      if (!holding) {
        return res.status(400).json({
          message: "You do not own this stock",
        });
      }

      if (quantity > holding.qty) {
        return res.status(400).json({
          message: `Insufficient quantity. Available quantity: ${holding.qty}`,
        });
      }

      holding.qty -= quantity;
      holding.price = stockPrice;

      if (holding.qty === 0) {
        await HoldingsModel.deleteOne({
          name,
          userId,
        });
      } else {
        await holding.save();
      }

      // Credit money after successful sale
      user.balance += totalAmount;
      await user.save();
    }

    // 7. Save order
    const newOrder = new OrdersModel({
      name,
      qty: quantity,
      price: stockPrice,
      mode,
      userId,
    });

    await newOrder.save();

    res.status(201).json({
      message: `${mode} order successful`,
      balance: user.balance,
    });

  } catch (error) {
    console.log("Order error:", error);

    res.status(500).json({
      message: "Something went wrong while placing order",
    });
  }
});

app.get("/allOrders", authMiddleware, async (req, res) => {
  try {
    let allOrders = await OrdersModel.find({
      userId: req.user.id,
    });

    res.json(allOrders);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error fetching orders" });
  }
});


app.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if all fields are provided
    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new UserModel({
      fullName,
      email,
      password: hashedPassword,
      balance: 50000,
    });

    await newUser.save();

    // Fetch initial holdings (template data)
    const initialHoldings = await HoldingsModel.find({
      userId: { $exists: false },
    }).lean();

    // Create independent holdings for this user
    const userHoldings = initialHoldings.map(
      ({ _id, ...holding }) => ({
        ...holding,
        userId: newUser._id,
      })
    );

    if (userHoldings.length > 0) {
      await HoldingsModel.insertMany(userHoldings);
    }

    // Fetch initial positions (template data)
    const initialPositions = await PositionsModel.find({
      userId: { $exists: false },
    }).lean();

    // Create independent positions for this user
    const userPositions = initialPositions.map(
      ({ _id, ...position }) => ({
        ...position,
        userId: newUser._id,
      })
    );

    if (userPositions.length > 0) {
      await PositionsModel.insertMany(userPositions);
    }

    res.status(201).json({
      message: "User registered successfully",
    });

  } catch (error) {
    console.log("Signup error:", error);

    res.status(500).json({
      message: "Something went wrong during signup",
    });
  }
});


app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if all fields are provided
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user using email
    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare entered password with hashed password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Store JWT in an HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production with HTTPS
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    // Login successful
    res.status(200).json({
      message: "Login successful",
    });
  } catch (error) {
    console.log("Login error:", error);

    res.status(500).json({
      message: "Something went wrong during login",
    });
  }
});


app.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id)
      .select("fullName email");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Authenticated successfully",
      user: {
        fullName: user.fullName,
        email: user.email,
      },
    });

  } catch (error) {
    console.log("Profile error:", error);

    res.status(500).json({
      message: "Error fetching profile",
    });
  }
});


app.post("/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "none",
    });

    res.status(200).json({
        message: "Logged out successfully",
    });
});

app.get("/funds", authMiddleware, async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      balance: user.balance,
    });
  } catch (error) {
    console.log("Funds error:", error);

    res.status(500).json({
      message: "Error fetching funds",
    });
  }
});

app.listen(PORT, () => {
  console.log("App started!");
  mongoose.connect(uri);
  console.log("DB Connected");
});
