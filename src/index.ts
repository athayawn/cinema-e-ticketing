import * as readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const MINIMAL_TICKET_DISCOUNT: number = 3;
const DISCOUNT_PERCENTAGE: number = 0.1;
const FOOD_PRICE_PER_TICKET: number = 25000;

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

function DisplayAllBookings(data: Booking[]): void {
    if (data.length === 0) {
        console.log("No bookings found.");
        return;
    }

    console.log("─────⇾ ALL BOOKINGS ⇽─────");
    data.forEach((booking) => {
        console.log(`ID: ${booking.id}`);
        console.log(`Movie: ${booking.movieTitle}`);
        console.log(`Showtime: ${booking.showtime}`);
        console.log(`Tickets: ${booking.ticketQuantity}`);
        console.log(`Studio: ${booking.studioName}`);
        console.log(`Food & Drinks: ${booking.foodAndDrinks ? "Yes" : "No"}`);
        console.log(`Total Price: Rp ${booking.totalPrice.toLocaleString("id-ID")}`);
        console.log("─────────────────────────────");
    });

    console.log("-".repeat(80));
    console.log(`Total bookings: ${data.length}`);
}

function displayBookingById(data: Booking[], id: number): void {
    const booking = data.find((b) => b.id === id);
    if (!booking) {
        console.log("Booking not found.");
        return;
    }
    console.log("─────⇾ BOOKING DETAILS ⇽─────");
    console.log(`Booking ID     : #${booking.id}`);
    console.log(`Movie          : [${booking.movieCode}] ${booking.movieTitle}`);
    console.log(`Showtime       : ${booking.showtime}`);
    console.log(`Studio         : ${booking.studioName}`);
    console.log(`Tickets        : ${booking.ticketQuantity}`);
    console.log(`Food & Drinks  : ${booking.foodAndDrinks ? "Yes" : "No"}`);
    console.log(`Total Price    : Rp${booking.totalPrice.toLocaleString("id-ID")}`);
    console.log("──────────────────────────────");
}

function createBooking(): void {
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
                        const foodPricePerTicket = hasFoodAndDrinks ? FOOD_PRICE_PER_TICKET : 0;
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

                    showMenu();
                });
            });
        });
    });
}

function updateBooking(id: number): void {
    const bookingIndex = bookings.findIndex((booking) => booking.id === id);

    if (bookingIndex === -1) {
        console.log("Booking ID not found!");
        showMenu();
        return;
    }

    const oldBooking = bookings[bookingIndex];

    if (!oldBooking) {
        console.log("Booking ID not found!");
        showMenu();
        return;
    }

    console.log("\n===== CURRENT BOOKING DATA =====");
    console.log(`Booking ID: #${oldBooking.id}`);
    console.log(`Movie: [${oldBooking.movieCode}] ${oldBooking.movieTitle}`);
    console.log(`Ticket Quantity: ${oldBooking.ticketQuantity}`);
    console.log(`Studio: ${oldBooking.studioName}`);
    console.log(`Food & Drinks: ${oldBooking.foodAndDrinks ? "Yes" : "No"}`);
    console.log(`Total Price: Rp${oldBooking.totalPrice.toLocaleString("id-ID")}`);

    console.log("\nEnter new values (press Enter to skip):");

    rl.question("New ticket quantity: ", (input: string) => {
        if (input.trim() !== "") {
            const quantity = Number(input);

            if (!Number.isInteger(quantity) || quantity <= 0) {
                console.log("Invalid ticket quantity. Enter a whole number greater than 0.");
                showMenu();
                return;
            }

            oldBooking.ticketQuantity = quantity;
        }

        const selectedStudio = Object.values(STUDIO_PRICES).find(
            (studio) => studio.name === oldBooking.studioName
        );

        if (!selectedStudio) {
            console.log("Studio price not found!");
            showMenu();
            return;
        }

        const foodPricePerTicket = oldBooking.foodAndDrinks ? FOOD_PRICE_PER_TICKET : 0;
        const rawTotal = oldBooking.ticketQuantity * (selectedStudio.price + foodPricePerTicket);
        const discountAmount =
            oldBooking.ticketQuantity >= MINIMAL_TICKET_DISCOUNT ? rawTotal * DISCOUNT_PERCENTAGE : 0;

        oldBooking.totalPrice = rawTotal - discountAmount;

        console.log("\n===== BOOKING UPDATED SUCCESSFULLY =====");
        console.log(`Booking ID: #${oldBooking.id}`);
        console.log(`Movie: [${oldBooking.movieCode}] ${oldBooking.movieTitle}`);
        console.log(`Ticket Quantity: ${oldBooking.ticketQuantity}`);
        console.log(`Studio: ${oldBooking.studioName}`);
        console.log(`Food & Drinks: ${oldBooking.foodAndDrinks ? "Yes" : "No"}`);
        console.log(`Total Price: Rp${oldBooking.totalPrice.toLocaleString("id-ID")}`);

        showMenu();
    });
}

function deleteBooking(id: number): void {
    const index = bookings.findIndex((b) => b.id === id);

    if (index === -1) {
        console.log(`Booking ID #${id} not found.`);
        showMenu();
        return;
    }

    const booking = bookings[index];
    if (!booking) {
        console.log(`Booking ID #${id} not found.`);
        showMenu();
        return;
    }

    console.log("\n===== BOOKING TO DELETE =====");
    console.log(`Booking ID : #${booking.id}`);
    console.log(`Movie      : [${booking.movieCode}] ${booking.movieTitle}`);
    console.log(`Tickets    : ${booking.ticketQuantity}`);
    console.log(`Total Price: Rp${booking.totalPrice.toLocaleString("id-ID")}`);

    rl.question("Are you sure you want to delete this booking? (Y/N): ", (answer: string) => {
        const confirm = answer.trim().toUpperCase();

        if (confirm === "Y") {
            bookings.splice(index, 1);
            console.log(`Booking #${id} deleted successfully. Remaining bookings: ${bookings.length}`);
        } else if (confirm === "N") {
            console.log("Deletion cancelled.");
        } else {
            console.log("Invalid input. Deletion cancelled.");
        }

        showMenu();
    });
}

function searchBookings(): void {
    if (bookings.length === 0) {
        console.log("No bookings to search. The booking list is empty.");
        showMenu();
        return;
    }

    console.log("\n===== SEARCH BOOKINGS (press Enter to skip any filter) =====");

    rl.question("Keyword (movie title or code): ", (keywordInput: string) => {
        rl.question("Studio filter (1 = Reguler / 2 = Premier / 3 = IMAX): ", (studioInput: string) => {
            rl.question("Minimum total price (Rp): ", (minInput: string) => {
                rl.question("Maximum total price (Rp): ", (maxInput: string) => {
                    const keyword: string = keywordInput.trim().toLowerCase();

                    let studioName: string | null = null;
                    if (studioInput.trim() !== "") {
                        const studio = STUDIO_PRICES[Number(studioInput.trim())];
                        if (!studio) {
                            console.log("Invalid studio filter. Choose 1, 2, or 3.");
                            showMenu();
                            return;
                        }
                        studioName = studio.name;
                   
                    let minPrice: number = 0;
                    let maxPrice: number = Infinity;

                    if (minInput.trim() !== "") {
                        minPrice = Number(minInput.trim());
                        if (!Number.isFinite(minPrice) || minPrice < 0) {
                            console.log("Invalid minimum price. Enter a number of 0 or more.");
                            showMenu();
                            return;
                        }
                    }

                    if (maxInput.trim() !== "") {
                        maxPrice = Number(maxInput.trim());
                        if (!Number.isFinite(maxPrice) || maxPrice < 0) {
                            console.log("Invalid maximum price. Enter a number of 0 or more.");
                            showMenu();
                            return;
                        }
                    }

                    if (minPrice > maxPrice) {
                        console.log("Minimum price cannot be greater than maximum price.");
                        showMenu();
                        return;
                    }

                    const results = bookings.filter((b) => {
                        const matchKeyword =
                            keyword === "" ||
                            b.movieTitle.toLowerCase().includes(keyword) ||
                            b.movieCode.includes(keyword);
                        const matchStudio = studioName === null || b.studioName === studioName;
                        const matchPrice = b.totalPrice >= minPrice && b.totalPrice <= maxPrice;
                        return matchKeyword && matchStudio && matchPrice;
                    });

                    console.log("\n─────⇾ SEARCH RESULTS ⇽─────");
                    console.log(`Keyword : ${keyword === "" ? "(any)" : `"${keywordInput.trim()}"`}`);
                    console.log(`Studio  : ${studioName ?? "(any)"}`);
                    console.log(
                        `Price   : ${minPrice > 0 ? "Rp" + minPrice.toLocaleString("id-ID") : "(no min)"} - ` +
                        `${maxPrice !== Infinity ? "Rp" + maxPrice.toLocaleString("id-ID") : "(no max)"}`
                    );
                    console.log("─────────────────────────────");

                    if (results.length === 0) {
                        console.log("No bookings found matching your search.");
                    } else {
                        console.log(`Found ${results.length} booking(s):\n`);
                        results.forEach((b) => {
                            console.log(`#${b.id} | [${b.movieCode}] ${b.movieTitle} (${b.showtime})`);
                            console.log(`    ${b.studioName} | ${b.ticketQuantity} ticket(s) | Food & Drinks: ${b.foodAndDrinks ? "Yes" : "No"}`);
                            console.log(`    Total: Rp${b.totalPrice.toLocaleString("id-ID")}`);
                        });
                    }

                    showMenu();
                });
            });
        });
    });
}

function showMenu(): void {
    console.log("\n─────⇾ JEMJEM CINEMAS ⇽─────");
    console.log("1. Create booking");
    console.log("2. View all bookings");
    console.log("3. Update booking by ID");
    console.log("4. View booking by ID");
    console.log("5. Delete booking by ID");
    console.log("6. Search bookings");
    console.log("7. Exit");

    rl.question("Choose a menu (1-7): ", (choice: string) => {
        switch (choice.trim()) {
            case "1":
                createBooking();
                break;
            case "2":
                DisplayAllBookings(bookings);
                showMenu();
                break;
            case "3":
                rl.question("Enter booking ID: ", (input: string) => {
                    const id: number = Number(input.trim());
                    if (!Number.isInteger(id) || id <= 0) {
                        console.log("Invalid ID. Enter a whole number greater than 0.");
                        showMenu();
                    } else {
                        updateBooking(id);
                    }
                });
                break;
            case "4":
                rl.question("Enter booking ID: ", (input: string) => {
                    const id: number = Number(input.trim());
                    if (!Number.isInteger(id) || id <= 0) {
                        console.log("Invalid ID. Enter a whole number greater than 0.");
                    } else {
                        displayBookingById(bookings, id);
                    }
                    showMenu();
                });
                break;
            case "5":
                if (bookings.length === 0) {
                    console.log("No bookings to delete. The booking list is empty.");
                    showMenu();
                    break;
                }
                rl.question("Enter booking ID to delete: ", (input: string) => {
                    const id: number = Number(input.trim());
                    if (!Number.isInteger(id) || id <= 0) {
                        console.log("Invalid ID. Enter a whole number greater than 0.");
                        showMenu();
                    } else {
                        deleteBooking(id);
                    }
                });
                break;
            case "6":
                searchBookings();
                break;
            case "7":
                console.log("Thank you! Goodbye.");
                rl.close();
                break;
            default:
                console.log("Invalid menu choice. Please select 1 to 7.");
                showMenu();
                break;
        }
    });
}

console.log("================================");
showMenu();
