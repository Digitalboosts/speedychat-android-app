export type RootStackParamList = {
  Main: undefined;
  ChatWindow: {
    prompt: String;
    convo: [];
  };
  PPTGenerator: {
    draftId: String;
  };
  HumanizeContent: undefined;
  UndetectableSeo: undefined;
  PdfPreviewer: {
    toolName: String;
    blobUrl: String;
    responseBlobUrl: String;
  };
  OpenWithPreviewer: {
    pdfUrl: string;
    fileName: String;
  };
  UploadFile: {
    tool: String;
    desc: String;
  };
  MergePdf: {
    pdf: undefined;
  };
  SplitPdf: {
    pdf: undefined;
  };
  DownloadFile: {
    toolResponse: undefined;
    toolName: String;
  };
  DownloadMultiFiles: {
    toolResponse: undefined;
    toolName: String;
  };
  ShowResponse: {
    toolResponse: undefined;
    toolName: undefined;
  };
  IntroPage: undefined;
  Welcome: undefined;
  Signup: undefined;
  CompleteProfile: {
    email: String;
    password: String;
  };
  Login: String;
  ResetPassword: {};
  ChangePassword: {};

  OtpCodeVerification: {
    email: String;
    password?: String;
    prevPage?: String;
  };
  CreateNewPassword: {
    email: String;
    otp: String;
  };
  Account: undefined;
  PersonalInfo: undefined;
  Security: undefined;
  Language: undefined;
  HelpCenter: undefined;
  ContactUs: undefined;
  PrivacyPolicy: undefined;
  About: undefined;
  Output: {
    response?: any;
    toolName: string;
  };
  Form: {
    category: String;
    desc: String;
  };
  Wallet: undefined;
  TopUp: undefined;
  Rewards: undefined;
  OfferDetails: {
    couponDetails: undefined;
  };
  PaymentPage: undefined;
  // PaymentMethods: {
  //   amount: String;
  // };
  // AddNewCard: undefined;
  Referral: undefined;
  History: {
    setMessagesFunc: undefined;
  };
  SingleArticle: {
    data: undefined;
  };
  Discover: undefined;
  BookmarkArticle: undefined;
  Humanize: undefined;
  Summarizer: undefined;
  ResumeBuilder: undefined;
  DraftManagerView: {
    draftId: number;
  }
  ResumeForm: {
    tempInfo: undefined;
  };
  AllFiles: {
    toolName: String;
  };
  ScannedToText: {
    toolName: String;
  };
  ScannedToNative: {
    toolName: String;
  };
  ResumeReview: {
    tempInfo: undefined;
    formData: any;
    docsId: undefined;
    sections: undefined;
    isOldResumeUploaded: undefined;
  };
  Previewer: {
    toolResponse: undefined;
    toolName: String;
  };
  TextEditor: {
    tool: String;
    fileName: String;
  };
  FeedBackAndDelete: {};
  Scanner: {};
  PaymentInformation: {};

};
