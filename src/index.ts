import * as readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const MINIMAL_TICKET_DISCOUNT: number = 3;
const DISCOUNT_PERCENTAGE: number = 0.1;

interface Booking {
    id: number;
    movieCode: string;
    movieTitle: string;
    showtime: string;
    ticketQuantity: number;
    studioName: string;
    foodAndDrinks: boolean;
    totalPrice: number;
}

const bookings: Booking[] = [];
let nextBookingId: number = 1;

const STUDIO_PRICES: Record<number, { name: string; price: number }> = {
    1: { name: "Reguler", price: 40000 },
    2: { name: "Premier", price: 75000 },
    3: { name: "IMAX", price: 95000 },
};

console.log("─────⇾ JEMJEM CINEMAS ⇽─────");
console.log(" ✷  CHOOSE YOUR MOVIE!  ✷");
console.log("001 GODZILLA MINUS ZERO     |  09.45");
console.log("002 TWILIGHT BREAKING DAWN  |  10.50");
console.log("003 MIDSOMMAR               |  11.00");
console.log("004 KUASA GELAP             |  11.35");
console.log("005 TROLLS 2                |  12.00");
console.log("─────────────────────────────");

rl.question("Choose a film to watch! (1/2/3/4/5): ", (MovieNumber: string) => {
    rl.question("How many tickets do you wish to buy?: ", (TicketQuantity: string) => {
        rl.question("Studio selection (1 = Reguler / 2 = Premier / 3 = IMAX): ", (StudioSelection: string) => {
            rl.question("Do you want to buy food and drinks? (Y/N): ", (FoodAndDrinks: string) => {
                const movieChoice = MovieNumber.trim();
                const ticketQuantity: number = Number(TicketQuantity.trim());
                const studioSelection: number = Number(StudioSelection.trim());
                const foodAndDrinksInput: string = FoodAndDrinks.trim().toUpperCase();

                let movieCode: string = "";
                let movieTitle: string = "";
                let showtime: string = "";
                let validationsuccess: boolean = true;

                switch (movieChoice) {
                    case "1":
                        movieCode = "001";
                        movieTitle = "GODZILLA MINUS ZERO";
                        showtime = "09.45";
                        break;
                    case "2":
                        movieCode = "002";
                        movieTitle = "TWILIGHT BREAKING DAWN";
                        showtime = "10.50";
                        break;
                    case "3":
                        movieCode = "003";
                        movieTitle = "MIDSOMMAR";
                        showtime = "11.00";
                        break;
                    case "4":
                        movieCode = "004";
                        movieTitle = "KUASA GELAP";
                        showtime = "11.35";
                        break;
                    case "5":
                        movieCode = "005";
                        movieTitle = "TROLLS 2";
                        showtime = "12.00";
                        break;
                    default:
                        validationsuccess = false;
                        console.log("Invalid movie choice. Please select 1 to 5.");
                        break;
                }

                if (!Number.isInteger(ticketQuantity) || ticketQuantity <= 0) {
                    validationsuccess = false;
                    console.log("Invalid ticket quantity. Enter a whole number greater than 0.");
                }

                const selectedStudio = STUDIO_PRICES[studioSelection];
                if (!selectedStudio) {
                    validationsuccess = false;
                    console.log("Invalid studio selection. Choose 1 (Reguler), 2 (Premier), or 3 (IMAX).");
                }

                if (foodAndDrinksInput !== "Y" && foodAndDrinksInput !== "N") {
                    validationsuccess = false;
                    console.log("Invalid food and drinks option. Enter Y or N.");
                }

                if (validationsuccess && selectedStudio) {
                    const hasFoodAndDrinks = foodAndDrinksInput === "Y";
                    const foodPricePerTicket = hasFoodAndDrinks ? 25000 : 0;
                    const rawTotal = ticketQuantity * (selectedStudio.price + foodPricePerTicket);
                    const discountAmount =
                        ticketQuantity >= MINIMAL_TICKET_DISCOUNT ? rawTotal * DISCOUNT_PERCENTAGE : 0;
                    const totalPrice = rawTotal - discountAmount;

                    const newBooking: Booking = {
                        id: nextBookingId++,
                        movieCode,
                        movieTitle,
                        showtime,
                        ticketQuantity,
                        studioName: selectedStudio.name,
                        foodAndDrinks: hasFoodAndDrinks,
                        totalPrice,
                    };

                    bookings.push(newBooking);

                    console.log("\n=== BOOKING CREATED SUCCESSFULLY ===");
                    console.log(`Booking ID     : #${newBooking.id}`);
                    console.log(`Movie          : [${newBooking.movieCode}] ${newBooking.movieTitle} (${newBooking.showtime})`);
                    console.log(`Studio         : ${newBooking.studioName}`);
                    console.log(`Tickets        : ${newBooking.ticketQuantity}`);
                    console.log(`Food & Drinks  : ${newBooking.foodAndDrinks ? "Yes" : "No"}`);
                    if (discountAmount > 0) {
                        console.log(`Discount (10%) : -Rp${discountAmount.toLocaleString("id-ID")}`);
                    }
                    console.log(`Total Price    : Rp${newBooking.totalPrice.toLocaleString("id-ID")}`);
                    console.log("====================================");
                } else {
                    console.log("\nBooking failed due to invalid input. No record was created.");
                }

                rl.close();
            });
        });
    });
});
