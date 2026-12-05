export interface ScheduledStop {
  times: {
    arrival: {
      estimated?: string;
      scheduled: string;
    };
  };
  variant: {
    name: string;
  };
}

export interface RouteSchedule {
  route: {
    number: string | number;
  };
  "scheduled-stops": ScheduledStop[];
}

export interface TransitScheduleResponse {
  "stop-schedule": {
    "route-schedules": RouteSchedule[];
  };
}

export interface Bus {
  route: string | number;
  destination: string;
  arrival: string;
}