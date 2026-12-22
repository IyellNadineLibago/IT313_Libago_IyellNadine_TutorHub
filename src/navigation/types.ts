export type TabParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Tabs: undefined;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};