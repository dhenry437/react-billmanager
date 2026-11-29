jest.mock("../services/event.service");
const {
  calculateDailyTargetSavings,
} = require("../controllers/calendar.controller");
const { RRule } = require("rrule");

describe("calendar.controller.js", () => {
  describe("calculateDailyTargetSavings", () => {
    let allBillEvents;
    let allPaydayEvents;
    let monthViewDates;
    let result;

    beforeEach(() => {
      allBillEvents = [
        {
          id: "7ddd5ada-fd16-47a1-b361-32618240c46d",
          name: "Hello Fresh",
          description: "Weekly meal kit subscription",
          amount: 85,
          type: "bill",
          rruleString:
            "DTSTART:20240221T000000Z\nRRULE:WKST=SU;FREQ=WEEKLY;INTERVAL=1;BYDAY=WE",
        },
        {
          id: "02032928-52fb-48ca-a99a-346383b74645",
          name: "Telstra",
          description: "incl. Pixel 8 repayment",
          amount: 101.8,
          type: "bill",
          rruleString:
            "DTSTART:20231109T000000Z\n" +
            "RRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=9",
        },
        {
          id: "8dd648cb-fe42-4512-8a5a-58e168837782",
          name: "Rent",
          description: "Sackville St monthly rent",
          amount: 1173,
          type: "bill",
          rruleString:
            "DTSTART:20230415T000000Z\n" +
            "RRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=15",
        },
        {
          id: "a17186ce-46d9-41b4-ab84-232d2e1dc936",
          name: "Gas",
          description: "Energy Australia",
          amount: 75,
          type: "bill",
          rruleString:
            "DTSTART:20230222T000000Z\n" +
            "RRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=22",
        },
        {
          id: "c4c2fd04-9218-4ccf-825d-d039b7c05103",
          name: "Electricity",
          description: "Energy Australia",
          amount: 225,
          type: "bill",
          rruleString:
            "DTSTART:20230222T000000Z\n" +
            "RRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=22",
        },
        {
          id: "970288e5-be94-470d-b63b-3c3581433082",
          name: "Car Insurance",
          description: "Youi car insurance",
          amount: 1104,
          type: "bill",
          rruleString:
            "DTSTART:20240913T000000Z\nRRULE:WKST=SU;FREQ=YEARLY;INTERVAL=1",
        },
      ];

      allBillEvents = allBillEvents.map(event => {
        event.rrule = RRule.fromString(event.rruleString);
        return event;
      });

      allPaydayEvents = [
        {
          id: "9c7eaf6f-7dc9-4e3e-8a53-1ecd6e9272ed",
          name: "Flexcube",
          description: "Flexcube fortnightly pay",
          amount: 2048,
          type: "payday",
          rruleString:
            "DTSTART:20190805T000000Z\nRRULE:WKST=SU;FREQ=WEEKLY;INTERVAL=2;BYDAY=FR",
        },
        {
          id: "437913e8-1037-478b-810a-9d823c028688",
          name: "Jotun",
          description: "Jotun Australia monthly pay",
          amount: 5063.66,
          type: "payday",
          rruleString:
            "DTSTART:20241115T000000Z\n" +
            "RRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=15",
        },
      ];

      allPaydayEvents = allPaydayEvents.map(event => {
        event.rrule = RRule.fromString(event.rruleString);
        return event;
      });

      monthViewDates = [
        "2025-08-31",
        "2025-09-01",
        "2025-09-02",
        "2025-09-03",
        "2025-09-04",
        "2025-09-05",
        "2025-09-06",
        "2025-09-07",
        "2025-09-08",
        "2025-09-09",
        "2025-09-10",
        "2025-09-11",
        "2025-09-12",
        "2025-09-13",
        "2025-09-14",
        "2025-09-15",
        "2025-09-16",
        "2025-09-17",
        "2025-09-18",
        "2025-09-19",
        "2025-09-20",
        "2025-09-21",
        "2025-09-22",
        "2025-09-23",
        "2025-09-24",
        "2025-09-25",
        "2025-09-26",
        "2025-09-27",
        "2025-09-28",
        "2025-09-29",
        "2025-09-30",
        "2025-10-01",
        "2025-10-02",
        "2025-10-03",
        "2025-10-04",
      ];

      result = calculateDailyTargetSavings(
        monthViewDates,
        allBillEvents,
        allPaydayEvents
      );
    });

    it("should contain Hello Fresh on 2025-09-16 with amount 170", () => {
      expect(
        result.find(d => d.date === "2025-09-16").targetSavings.breakdown
      ).toContainEqual(
        expect.objectContaining({ name: "Hello Fresh", amount: 170 })
      );
    });

    it("should contain Hello Fresh on 2025-09-17 with amount 85", () => {
      expect(
        result.find(d => d.date === "2025-09-17").targetSavings.breakdown
      ).toContainEqual(
        expect.objectContaining({ name: "Hello Fresh", amount: 85 })
      );
    });

    it("should not contain Hello Fresh on 2025-09-24", () => {
      expect(
        result.find(d => d.date === "2025-09-24").targetSavings.breakdown
      ).not.toContainEqual(expect.objectContaining({ name: "Hello Fresh" }));
    });

    it("should calculate target savings for a non-recurring bill across paydays", () => {
      const oneOffBill = {
        id: "one-off-1",
        name: "Doctor Specialist",
        description: "Specialist consultation",
        amount: 300,
        type: "bill",
        createdAt: "2025-09-10T00:00:00.000Z",
        rruleString: "DTSTART:20250928T000000Z\nRRULE:FREQ=DAILY;COUNT=1",
        rrule: RRule.fromString(
          "DTSTART:20250928T000000Z\nRRULE:FREQ=DAILY;COUNT=1"
        ),
        reactState: { recurring: false },
      };

      const testResult = calculateDailyTargetSavings(
        monthViewDates,
        [oneOffBill],
        allPaydayEvents
      );

      // On 2025-09-11 (before any payday after Sept 10): 0 passed out of 3 paydays (Sept 12, 15, 26)
      expect(
        testResult.find(d => d.date === "2025-09-11").targetSavings.amount
      ).toBe(0);

      // On 2025-09-13 (after 1 payday: Sept 12): 1/3 * 300 = 100
      expect(
        testResult.find(d => d.date === "2025-09-13").targetSavings.amount
      ).toBe(100);

      // On 2025-09-16 (after 2 paydays: Sept 12, 15): 2/3 * 300 = 200
      expect(
        testResult.find(d => d.date === "2025-09-16").targetSavings.amount
      ).toBe(200);

      // On 2025-09-27 (after 3 paydays: Sept 12, 15, 26): 3/3 * 300 = 300
      expect(
        testResult.find(d => d.date === "2025-09-27").targetSavings.amount
      ).toBe(300);
    });

    it("should include 100% of a newly added recurring bill due before the next payday starting from the funding payday", () => {
      // Bill created around Sept 15, due Sept 20. Last payday is Sept 15, next payday is Sept 26.
      const newRecurringBill = {
        id: "new-rec-1",
        name: "Car Registration",
        description: "Quarterly rego",
        amount: 240,
        type: "bill",
        createdAt: "2025-09-15T05:00:00.000Z",
        rruleString:
          "DTSTART:20250920T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=20",
        rrule: RRule.fromString(
          "DTSTART:20250920T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=20"
        ),
        reactState: {
          recurring: true,
          recurringN: "3",
          recurringFrequency: "months",
        },
      };

      const testResult = calculateDailyTargetSavings(
        monthViewDates,
        [newRecurringBill],
        allPaydayEvents
      );

      // On 2025-09-14 (before the funding payday Sept 15): 0
      expect(
        testResult.find(d => d.date === "2025-09-14").targetSavings.amount
      ).toBe(0);

      // On 2025-09-15 (payday): entire 240 is allocated for this bill
      expect(
        testResult.find(d => d.date === "2025-09-15").targetSavings.breakdown
      ).toContainEqual(
        expect.objectContaining({ name: "Car Registration", amount: 240 })
      );

      // On 2025-09-16: entire 240 remains allocated
      expect(
        testResult.find(d => d.date === "2025-09-16").targetSavings.breakdown
      ).toContainEqual(
        expect.objectContaining({ name: "Car Registration", amount: 240 })
      );

      // On 2025-09-19: entire 240 remains allocated
      expect(
        testResult.find(d => d.date === "2025-09-19").targetSavings.breakdown
      ).toContainEqual(
        expect.objectContaining({ name: "Car Registration", amount: 240 })
      );
    });

    it("should divide a newly added recurring bill across future paydays if created with paydays ahead", () => {
      // Bill created on Sept 10, first due date Sept 28.
      // Paydays ahead: Sept 12, 15, 26 (3 paydays).
      const newRecurringBillFuture = {
        id: "new-rec-future",
        name: "Gym Membership",
        description: "Quarterly gym",
        amount: 300,
        type: "bill",
        createdAt: "2025-09-10T00:00:00.000Z",
        rruleString:
          "DTSTART:20250928T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=28",
        rrule: RRule.fromString(
          "DTSTART:20250928T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=28"
        ),
        reactState: {
          recurring: true,
          recurringN: "3",
          recurringFrequency: "months",
        },
      };

      const testResult = calculateDailyTargetSavings(
        monthViewDates,
        [newRecurringBillFuture],
        allPaydayEvents
      );

      // On 2025-09-11 (before any payday after Sept 10): 0
      expect(
        testResult.find(d => d.date === "2025-09-11").targetSavings.amount
      ).toBe(0);

      // On 2025-09-13 (after 1 payday: Sept 12): 1/3 * 300 = 100
      expect(
        testResult.find(d => d.date === "2025-09-13").targetSavings.amount
      ).toBe(100);

      // On 2025-09-16 (after 2 paydays: Sept 12, 15): 2/3 * 300 = 200
      expect(
        testResult.find(d => d.date === "2025-09-16").targetSavings.amount
      ).toBe(200);

      // On 2025-09-27 (after 3 paydays: Sept 12, 15, 26): 3/3 * 300 = 300
      expect(
        testResult.find(d => d.date === "2025-09-27").targetSavings.amount
      ).toBe(300);
    });

    it("should add fixed buffer to target savings when base savings > 0", () => {
      const unbufferedDay = result.find(d => d.date === "2025-09-17").targetSavings.amount;
      const bufferedResult = calculateDailyTargetSavings(
        monthViewDates,
        allBillEvents,
        allPaydayEvents,
        { bufferType: "fixed", bufferValue: 50 }
      );

      const dayItem = bufferedResult.find(d => d.date === "2025-09-17");
      expect(dayItem.targetSavings.baseAmount).toBe(unbufferedDay);
      expect(dayItem.targetSavings.bufferAmount).toBe(50);
      expect(dayItem.targetSavings.amount).toBe(unbufferedDay + 50);
    });

    it("should add percentage buffer to target savings when base savings > 0", () => {
      const unbufferedDay = result.find(d => d.date === "2025-09-17").targetSavings.amount;
      const expectedBuffer = Math.round(unbufferedDay * 0.1 * 100) / 100;
      const bufferedResult = calculateDailyTargetSavings(
        monthViewDates,
        allBillEvents,
        allPaydayEvents,
        { bufferType: "percentage", bufferValue: 10 }
      );

      const dayItem = bufferedResult.find(d => d.date === "2025-09-17");
      expect(dayItem.targetSavings.baseAmount).toBe(unbufferedDay);
      expect(dayItem.targetSavings.bufferAmount).toBe(expectedBuffer);
      expect(dayItem.targetSavings.amount).toBe(unbufferedDay + expectedBuffer);
    });

    it("should allocate 100% of an existing recurring bill when 0 paydays exist in the bill cycle before the bill due date", () => {
      const recurringRent = {
        id: "recurring-rent",
        name: "Rent",
        description: "Monthly rent",
        amount: 1200,
        type: "bill",
        rruleString:
          "DTSTART:20240115T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=15",
        rrule: RRule.fromString(
          "DTSTART:20240115T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=15"
        ),
        reactState: { recurring: true },
      };

      const paydaysWithGap = [
        {
          id: "old-payday",
          name: "Old Job",
          amount: 2000,
          type: "payday",
          rruleString:
            "DTSTART:20250115T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;UNTIL=20250915T000000Z;BYMONTHDAY=15",
          rrule: RRule.fromString(
            "DTSTART:20250115T000000Z\nRRULE:WKST=SU;FREQ=MONTHLY;INTERVAL=1;UNTIL=20250915T000000Z;BYMONTHDAY=15"
          ),
        },
        {
          id: "new-payday",
          name: "New Job",
          amount: 2000,
          type: "payday",
          rruleString:
            "DTSTART:20251016T000000Z\nRRULE:WKST=SU;FREQ=WEEKLY;INTERVAL=1;BYDAY=FR",
          rrule: RRule.fromString(
            "DTSTART:20251016T000000Z\nRRULE:WKST=SU;FREQ=WEEKLY;INTERVAL=1;BYDAY=FR"
          ),
        },
      ];

      const testDates = ["2025-10-14"];
      const testResult = calculateDailyTargetSavings(
        testDates,
        [recurringRent],
        paydaysWithGap
      );

      expect(
        testResult.find(d => d.date === "2025-10-14").targetSavings.amount
      ).toBe(1200);
      expect(
        testResult.find(d => d.date === "2025-10-14").targetSavings.breakdown
      ).toContainEqual(
        expect.objectContaining({
          name: "Rent",
          amount: 1200,
          calculation: {
            type: "full",
            billAmount: 1200,
          },
        })
      );
    });

    it("should include equation calculation metadata on breakdown items and buffer", () => {
      const bufferedResult = calculateDailyTargetSavings(
        monthViewDates,
        allBillEvents,
        allPaydayEvents,
        { bufferType: "percentage", bufferValue: 10 }
      );

      const sept16 = bufferedResult.find(d => d.date === "2025-09-16").targetSavings;
      expect(sept16.bufferType).toBe("percentage");
      expect(sept16.bufferValue).toBe(10);

      const helloFresh = sept16.breakdown.find(b => b.name === "Hello Fresh");
      expect(helloFresh.calculation).toEqual({
        type: "occurrences",
        billAmount: 85,
        remainingOccurrences: 2,
        occurrencesInPaydayCycle: 2,
      });

      const gas = sept16.breakdown.find(b => b.name === "Gas");
      expect(gas.calculation).toEqual(
        expect.objectContaining({
          type: "paydays",
          billAmount: 75,
        })
      );
      expect(
        (gas.calculation.passedPaydays / gas.calculation.totalPaydays) *
          gas.calculation.billAmount
      ).toBeCloseTo(gas.amount, 5);
    });
  });
});


