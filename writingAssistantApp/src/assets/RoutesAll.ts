import React from 'react';

const Home = React.lazy(() => import('../app/pages/home/Home').then(module => ({ default: module.Home })));
const Assistant = React.lazy(() => import('../app/pages/aiAssistants/AiAssistants').then(module => ({ default: module.AiAssistants })));
const Tools = React.lazy(() => import('../app/pages/tools/Tools'));
const Explore = React.lazy(() => import('../app/pages/explore/Explore'));
const Chat = React.lazy(() => import('../app/pages/chat/Chat').then(module => ({ default: module.Chat })));

const Main = React.lazy(() => import('../app/pages/main').then(module => ({ default: module.Main })));
const Login = React.lazy(() => import('../app/pages/login/Login').then(module => ({ default: module.Login })));
const Signup = React.lazy(() => import('../app/pages/signup/Signup').then(module => ({ default: module.Signup })));
const Welcome = React.lazy(() => import('../app/pages/welcome/Welcome').then(module => ({ default: module.Welcome })));
const About = React.lazy(() => import('../app/pages/account/about/About').then(module => ({ default: module.About })));
import { IntroPage } from '../app/pages/introPage/IntroPage'

const Language = React.lazy(() => import('../app/pages/account/language/Language').then(module => ({ default: module.Language })));
const Security = React.lazy(() => import('../app/pages/account/security/Security').then(module => ({ default: module.Security })));
const HelpCenter = React.lazy(() => import('../app/pages/account/helpCenter/HelpCenter').then(module => ({ default: module.HelpCenter })));
const ResetPassword = React.lazy(() => import('../app/pages/resetPassword/ResetPassword').then(module => ({ default: module.ResetPassword })));
const PersonalInfo = React.lazy(() => import('../app/pages/account/personalInfo/PersonalInfo').then(module => ({ default: module.PersonalInfo })));
import { CompleteProfile } from '../app/pages/completeProfile/CompleteProfile'
const PrivacyPolicy = React.lazy(() => import('../app/pages/account/privacyPolicy/PrivacyPolicy').then(module => ({ default: module.PrivacyPolicy })));

const Wallet = React.lazy(() => import('../app/pages/account/wallet/Wallet').then(module => ({ default: module.Wallet })));
const TopUp = React.lazy(() => import('../app/pages/account/wallet/topUp/TopUp'));
const Referral = React.lazy(() => import('../app/pages/referral/Referral'));
const ContactUs = React.lazy(() => import('../app/pages/account/helpCenter/contactUs/ContactUs'));
const ChatWindow = React.lazy(() => import('../app/pages/chatWindow/ChatWindow').then(module => ({ default: module.ChatWindow })));
const Account = React.lazy(() => import('../app/pages/account/Account').then(module => ({ default: module.Account })));
const PPTGenerator = React.lazy(() => import('../app/pages/tools/paidTools/pptGenerator/PPTGenerator'));
const Summarizer = React.lazy(() => import('../app/pages/tools/paidTools/summarizer/Summarizer'));
const ResumeBuilder = React.lazy(() => import('../app/pages/tools/paidTools/resumeBuilder/ResumeBuilder'));
const ScannedToText = React.lazy(() => import('../app/pages/tools/paidTools/scannedToText/ScannedToText'));
const ScannedToNative = React.lazy(() => import('../app/pages/tools/paidTools/scannedToNative/ScannedToNative'));
const ChangePassword = React.lazy(() => import('../app/pages/account/security/ChangePassword/ChangePassword'));

const FeedBackAndDelete = React.lazy(() => import('../app/pages/account/security/FeedBackAndDelete/FeedBackAndDelete'));
const Scanner = React.lazy(() => import('../app/pages/tools/uploadFile/Scanner'));
const Rewards = React.lazy(() => import('../app/pages/account/wallet/rewards/Rewards').then(module => ({ default: module.Rewards })));


import { Output } from '../app/pages/output/Output';
import Form from '../app/pages/form/Form';
const OtpCodeVerification = React.lazy(() => import('../app/pages/resetPassword/otpCodeVerification/OtpCodeVerification').then(module => ({ default: module.OtpCodeVerification })));
const CreateNewPassword = React.lazy(() => import('../app/pages/resetPassword/createNewPassword/CreateNewPassword').then(module => ({ default: module.CreateNewPassword })));
const OpenWithPreviewer = React.lazy(() => import('../app/pages/chatWindow/pdfPreviewer/OpenWithPreviewer'));

import { History } from '../app/pages/history/History';
import PdfPreviewer from '../app/pages/chatWindow/pdfPreviewer/PdfPreviewer';
import UploadFile from '../app/pages/tools/uploadFile/UploadFile';
import DownloadFile from '../app/pages/tools/downloadFile/DownloadFile';
import PaymentMethods from '../app/pages/account/wallet/topUp/paymentMethods/PaymentMethods';
import AllFiles from '../app/pages/tools/paidTools/allFiles/AllFiles';
import ResumeForm from '../app/pages/tools/paidTools/resumeBuilder/resumeForm/ResumeForm';
import ResumeReview from '../app/pages/tools/paidTools/resumeBuilder/resumeReview/ResumeReview';
import Previewer from '../app/pages/tools/previewer/Previewer';
import MergePdf from '../app/pages/tools/mergePdf/MergePdf';
import TextEditor from '../app/pages/tools/textEditor/TextEditor';
import SplitPdf from '../app/pages/tools/splitPdf/SplitPdf';
import DownloadMultiFiles from '../app/pages/tools/downloadMutliFiles/DownloadMultiFiles';
import { Foregroundhnadler } from '../app/components/molecules/pushNotification/foreGround';
import { OfferDetails } from '../app/pages/account/wallet/rewards/offerDetails/OfferDetails';
import {
    NotificationServices,
    requestUserPermission,
} from '../app/components/molecules/pushNotification/pushNotification';
import { AppSkeletonPlaceholder } from '../app/components/molecules/AppSkeletonPlaceholder/AppSkeletonPlaceholder';

export { CompleteProfile, IntroPage, AppSkeletonPlaceholder, NotificationServices, requestUserPermission, Output, Form, History, PdfPreviewer, UploadFile, DownloadFile, PaymentMethods, AllFiles, ResumeForm, ResumeReview, Previewer, MergePdf, TextEditor, SplitPdf, DownloadMultiFiles, Foregroundhnadler, OfferDetails, OpenWithPreviewer, FeedBackAndDelete, Scanner, Rewards, Home, Assistant, Tools, Explore, Chat, Main, Login, Signup, Welcome, About, Language, Security, HelpCenter, ResetPassword, PersonalInfo, PrivacyPolicy, OtpCodeVerification, CreateNewPassword, Wallet, TopUp, Referral, ContactUs, ChatWindow, Account, PPTGenerator, Summarizer, ResumeBuilder, ScannedToText, ScannedToNative, ChangePassword }