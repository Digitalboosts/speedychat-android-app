import * as types from './actionTypes';

const initialState = {
  isLoading: false,
  isError: false,
  allFiles: [],
  allChatUploadedFiles: [],
  summarizeFile: [],
  allChat: [],
  singleChatHistory: [],
  conversation_id: '',
  humanizedContentHistory: [],
  allAIAssistantList: [],
  humanizedChat: '',
  humanizedContent: [],
  undetectableSeo: [],
  allChatHistory: [],
};

type Action = {
  type: string;
  payload?: any;
};

const reducer = (state: any = initialState, action: Action) => {
  const {type, payload} = action;
  switch (type) {
    // ---------------------------------------------------------- REQUEST ---------------------------------------------------------------

    // BLOG TOOLS ACTIONS
    case types.BLOG_TOPIC_IDEA_REQUEST:
    case types.BLOG_OUTLINE_REQUEST:
    case types.BLOG_CONTENT_REQUEST:
    case types.BLOG_IMAGE_BRIEF_REQUEST:
    case types.BLOG_TITLE_GENERATOR_REQUEST:
    case types.BLOG_CONTENT_CALENDAR_REQUEST:
    case types.BLOG_QUICK_CLICK_REQUEST:
    case types.BLOG_REWRITE_ARTICLE_REQUEST:
    case types.BLOG_ADVANCED_POST_REQUEST:
    case types.BLOG_SEO_OPTIMIZED_REQUEST:
    case types.BLOG_HUMAN_WRITTEN_REQUEST:
    // SOCIAL MEDIA TOOLS ACTIONS
    case types.ALL_IN_ONE_SOCIAL_POST_REQUEST:
    case types.HIDDEN_FACT_FINDER_REQUEST:
    case types.SOCIAL_MEDIA_CALENDAR_REQUEST:
    case types.FACEBOOK_POST_REQUEST:
    case types.INSTAGRAM_CAROUSEL_REQUEST:
    case types.INSTAGRAM_CAPTION_REQUEST:
    case types.LINKEDIN_POST_REQUEST:
    case types.PINTEREST_PIN_REQUEST:
    case types.INSTAGRAM_HASHTAG_GENERATOR_REQUEST:
    case types.SCRIPT_FOR_YOUTUBE_VIDEO_REQUEST:
    case types.SCRIPT_FOR_TIKTOK_VIDEO_REQUEST:
    case types.SCRIPT_FOR_INSTAGRAM_REEL_REQUEST:
    case types.TWITTER_POST_REQUEST:
    case types.HOOK_GENERATOR_REQUEST:
    case types.MOTIVATIONAL_POSTS_REQUEST:
    case types.TIKTOK_CAPTION_REQUEST:
    case types.INSTAGRAM_THREADS_GENERATOR_REQUEST:
    case types.REPLIES_FOR_INSTAGRAM_REQUEST:
    case types.REPLIES_FOR_LINKEDIN_REQUEST:
    case types.REPLIES_FOR_TWITTER_REQUEST:
    case types.REPLIES_FOR_FACEBOOK_REQUEST:
    // YOUTUBE TOOLS
    case types.YOUTUBE_IDEA_AND_CONTENT_PLANNER_REQUEST:
    case types.TITLE_AND_THUMBNAIL_IDEAS_REQUEST:
    case types.YT_SCRIPT_CREATOR_REQUEST:
    case types.DESCRIPTION_AND_TAGS_REQUEST:
    case types.TIMESTAMPS_REQUEST:
    case types.SHORTS_AND_REELS_CREATOR_REQUEST:
    case types.EXPLAINER_VIDEO_SCRIPT_REQUEST:
    case types.YOUTUBE_TAG_GENERATOR_REQUEST:
    // SEO TOOLS
    case types.META_TITLE_AND_DESCRIPTION_REQUEST:
    case types.CREATE_TOPICAL_MAP_REQUEST:
    case types.CLICKBAIT_TITLE_GENERATOR_REQUEST:
    case types.QUORA_ANSWER_REQUEST:
    case types.LONG_TAIL_KEYWORD_GENERATOR_REQUEST:
    case types.RELATED_KEYWORD_AND_ONPAGE_SEO_GUIDE_REQUEST:
    // ADVERTISING TOOLS
    case types.AD_COPY_REQUEST:
    case types.GOOGLE_AD_COPY_REQUEST:
    case types.AD_HOOK_CREATOR_REQUEST:
    case types.FACEBOOK_AD_COPY_REQUEST:
    case types.AD_TARGETING_HELPER_REQUEST:
    case types.FIND_USER_PAIN_POINT_REQUEST:
    case types.LINKEDIN_AD_REQUEST:
    case types.TIKTOK_ADS_REQUEST:
    // WRITING ASSISTANT
    case types.ADD_EMOJI_TEXT_REQUEST:
    case types.TEXT_IMPROVER_REQUEST:
    case types.SUMMARIZER_PRO_REQUEST:
    case types.REWRITE_ARTICLE_BYPASS_PLAGIARISM_REQUEST:
    case types.REWRITE_ARTICLE_BYPASS_AI_REQUEST:
    // WEBSITE CONTENT
    case types.DOMAIN_NAME_IDEAS_REQUEST:
    case types.CREATIVE_HOME_PAGE_REQUEST:
    case types.SERVICE_PAGE_CONTENT_REQUEST:
    case types.ABOUT_US_PAGE_CONTENT_REQUEST:
    case types.GET_SERVICE_DESCRIPTIONS_REQUEST:
    case types.INDIVIDUAL_SERVICE_REQUEST:
    case types.LANDING_PAGE_IMAGE_CONTENT_REQUEST:
    // EMAIL TOOLS
    case types.GENERATE_EMAIL_REQUEST:
    case types.REPLY_TO_EMAIL_REQUEST:
    case types.REWRITE_EMAIL_REQUEST:
    case types.SALES_EMAIL_V1_REQUEST:
    case types.SALES_EMAIL_V2_REQUEST:
    case types.PROMOTION_EMAIL_REQUEST:
    case types.EMAIL_SUBJECT_LINE_REQUEST:
    case types.ABANDONED_CART_EMAILS_REQUEST:
    case types.LEAD_MAGNET_IDEAS_REQUEST:
    case types.NEWSLETTER_EMAIL_REQUEST:
    case types.COLD_EMAIL_REQUEST:
    case types.FOLLOW_UP_COLD_EMAIL_REQUEST:
    // APPLICATION TOOLS
    case types.GENERATE_APPLICATION_REQUEST:
    // ECCOMMERCE TOOLS
    case types.PRODUCT_DESCRIPTION_REQUEST:
    case types.TAGLINE_GENERATOR_REQUEST:
    case types.OPTIMIZE_EBAY_LISTING_REQUEST:
    case types.AMAZON_PRODUCT_DESCRIPTION_REQUEST:
    // IDEA GENERATION
    case types.NICHE_IDEA_GENERATOR_REQUEST:
    // IMAGE PROMPTS
    case types.LOGO_DESIGN_IDEAS_REQUEST:
    case types.AIR_ART_REQUEST:
    // REPURPOSE CONTENT
    case types.VIDEO_TO_ARTICLE_CONVERTER_REQUEST:
    case types.ARTICLE_TO_VIDEO_SCRIPT_CONVERTER_REQUEST:
    case types.BLOG_TO_REELS_SCRIPT_REQUEST:
    case types.YOUTUBE_VIDEO_TO_BLOGPOST_REQUEST:
    // HR TOOLS
    case types.JOB_DESCRIPTION_GENERATOR_REQUEST:
    case types.INTERVIEW_SCHEDULING_EMAIL_GENERATOR_REQUEST:
    case types.EMPLOYEE_CONFIRMATION_EMAIL_REQUEST:
    case types.ONBOARDING_PROCESS_EMAIL_REQUEST:
    case types.JOB_REJECTION_EMAIL_REQUEST:
    case types.EMPLOYEE_SURVEY_QUESTIONAIRE_GENERATOR_REQUEST:
    case types.EMPLOYEE_REFERRAL_EMAIL_GENERATOR_REQUEST:
    case types.EXIT_INTERVIEW_QUESTIONNAIRE_GENERATOR_REQUEST:
    case types.INTERVIEW_ASSESMENT_QUESTIONNAIRE_GENERATOR_REQUEST:
    case types.INTERVIEW_OR_AI_FEEDBACK_REQUEST:
    case types.FUN_FRIDAY_IDEAS_REQUEST:
    case types.POTENTIAL_CANDIDATE_REACHOUT_EMAIL_GENERATOR_REQUEST:
    // MUSIC TOOLS
    case types.SONG_LYRICS_DESIGNER_REQUEST:
    // WEB STORY
    case types.GENERATE_WEB_STORY_REQUEST:

    // UPLOAD FILE
    case types.UPLOAD_REQUEST:

    // GET UPLOADED FILES REQUEST
    case types.GET_UPLOADED_FILES_REQUEST:

    // DELETE CHAT HISTORY REQUEST
    case types.DELETE_CHAT_HISTORY_REQUEST:

    // DELETE ALL CHAT HISTORY REQUEST
    case types.DELETE_ALL_CHAT_HISTORY_REQUEST:

    // NEW CHAT REQUEST
    case types.NEW_CHAT_REQUEST:
      return {...state, isLoading: true};

    // CHAT HISTORY REQUEST
    case types.GET_CHAT_HISTORY_REQUEST:

    // HUMANIZED CONTENT HISTORY REQUEST
    case types.GET_HUMANIZED_CONTENT_HISTORY_REQUEST:

    // MAKE HUMANIZED CONTENT REQUEST
    case types.GET_HUMANIZED_CONTENT_HISTORY_REQUEST:

    // PERFORM HUMANIZED CONTENT REQUEST
    case types.PERFORM_HUMANIZED_CONTENT_REQUEST:

    // GET ALL MESSAGES REQUEST
    case types.GET_ALL_MESSAGE_REQUEST:

    // SINGLE CHAT HISTORY REQUEST
    case types.MAKE_HUMANIZED_CONTENT_REQUEST:
      return {...state, isLoading: true};

    // ---------------------------------------------------------- SUCCESS ---------------------------------------------------------------

    // BLOG TOOLS ACTIONS
    case types.BLOG_TOPIC_IDEA_SUCCESS:
    case types.BLOG_OUTLINE_SUCCESS:
    case types.BLOG_CONTENT_SUCCESS:
    case types.BLOG_IMAGE_BRIEF_SUCCESS:
    case types.BLOG_TITLE_GENERATOR_SUCCESS:
    case types.BLOG_CONTENT_CALENDAR_SUCCESS:
    case types.BLOG_QUICK_CLICK_SUCCESS:
    case types.BLOG_REWRITE_ARTICLE_SUCCESS:
    case types.BLOG_ADVANCED_POST_SUCCESS:
    case types.BLOG_SEO_OPTIMIZED_SUCCESS:
    case types.BLOG_HUMAN_WRITTEN_SUCCESS:

    // SOCIAL MEDIA TOOLS ACTIONS
    case types.ALL_IN_ONE_SOCIAL_POST_SUCCESS:
    case types.HIDDEN_FACT_FINDER_SUCCESS:
    case types.SOCIAL_MEDIA_CALENDAR_SUCCESS:
    case types.FACEBOOK_POST_SUCCESS:
    case types.INSTAGRAM_CAROUSEL_SUCCESS:
    case types.INSTAGRAM_CAPTION_SUCCESS:
    case types.LINKEDIN_POST_SUCCESS:
    case types.PINTEREST_PIN_SUCCESS:
    case types.INSTAGRAM_HASHTAG_GENERATOR_SUCCESS:
    case types.SCRIPT_FOR_YOUTUBE_VIDEO_SUCCESS:

    case types.SCRIPT_FOR_TIKTOK_VIDEO_SUCCESS:
    case types.SCRIPT_FOR_INSTAGRAM_REEL_SUCCESS:
    case types.TWITTER_POST_SUCCESS:
    case types.HOOK_GENERATOR_SUCCESS:
    case types.MOTIVATIONAL_POSTS_SUCCESS:
    case types.TIKTOK_CAPTION_SUCCESS:
    case types.INSTAGRAM_THREADS_GENERATOR_SUCCESS:
    case types.REPLIES_FOR_INSTAGRAM_SUCCESS:
    case types.REPLIES_FOR_LINKEDIN_SUCCESS:
    case types.REPLIES_FOR_TWITTER_SUCCESS:
    case types.REPLIES_FOR_FACEBOOK_SUCCESS:
    // YOUTUBE TOOLS
    case types.YOUTUBE_IDEA_AND_CONTENT_PLANNER_SUCCESS:
    case types.TITLE_AND_THUMBNAIL_IDEAS_SUCCESS:
    case types.YT_SCRIPT_CREATOR_SUCCESS:
    case types.DESCRIPTION_AND_TAGS_SUCCESS:
    case types.TIMESTAMPS_SUCCESS:
    case types.SHORTS_AND_REELS_CREATOR_SUCCESS:
    case types.EXPLAINER_VIDEO_SCRIPT_SUCCESS:
    case types.YOUTUBE_TAG_GENERATOR_SUCCESS:
    // SEO TOOLS
    case types.META_TITLE_AND_DESCRIPTION_SUCCESS:
    case types.CREATE_TOPICAL_MAP_SUCCESS:
    case types.CLICKBAIT_TITLE_GENERATOR_SUCCESS:
    case types.QUORA_ANSWER_SUCCESS:
    case types.LONG_TAIL_KEYWORD_GENERATOR_SUCCESS:
    case types.RELATED_KEYWORD_AND_ONPAGE_SEO_GUIDE_SUCCESS:
    // ADVERTISING TOOLS
    case types.AD_COPY_SUCCESS:
    case types.GOOGLE_AD_COPY_SUCCESS:
    case types.AD_HOOK_CREATOR_SUCCESS:
    case types.FACEBOOK_AD_COPY_SUCCESS:
    case types.AD_TARGETING_HELPER_SUCCESS:
    case types.FIND_USER_PAIN_POINT_SUCCESS:
    case types.LINKEDIN_AD_SUCCESS:
    case types.TIKTOK_ADS_SUCCESS:
    // WRITING ASSISTANT
    case types.ADD_EMOJI_TEXT_SUCCESS:
    case types.TEXT_IMPROVER_SUCCESS:
    case types.SUMMARIZER_PRO_SUCCESS:
    case types.REWRITE_ARTICLE_BYPASS_PLAGIARISM_SUCCESS:
    case types.REWRITE_ARTICLE_BYPASS_AI_SUCCESS:
    // WEBSITE CONTENT
    case types.DOMAIN_NAME_IDEAS_SUCCESS:
    case types.CREATIVE_HOME_PAGE_SUCCESS:
    case types.SERVICE_PAGE_CONTENT_SUCCESS:
    case types.ABOUT_US_PAGE_CONTENT_SUCCESS:
    case types.GET_SERVICE_DESCRIPTIONS_SUCCESS:
    case types.INDIVIDUAL_SERVICE_SUCCESS:
    case types.LANDING_PAGE_IMAGE_CONTENT_SUCCESS:
    // EMAIL TOOLS
    case types.GENERATE_EMAIL_SUCCESS:
    case types.REWRITE_EMAIL_SUCCESS:
    case types.REPLY_TO_EMAIL_SUCCESS:
    case types.SALES_EMAIL_V1_SUCCESS:
    case types.SALES_EMAIL_V2_SUCCESS:
    case types.PROMOTION_EMAIL_SUCCESS:
    case types.EMAIL_SUBJECT_LINE_SUCCESS:
    case types.ABANDONED_CART_EMAILS_SUCCESS:
    case types.LEAD_MAGNET_IDEAS_SUCCESS:
    case types.NEWSLETTER_EMAIL_SUCCESS:
    case types.COLD_EMAIL_SUCCESS:
    case types.FOLLOW_UP_COLD_EMAIL_SUCCESS:

    // APPLICATION TOOLS
    case types.GENERATE_APPLICATION_SUCCESS:
    // ECCOMMERCE TOOLS
    case types.PRODUCT_DESCRIPTION_SUCCESS:
    case types.TAGLINE_GENERATOR_SUCCESS:
    case types.OPTIMIZE_EBAY_LISTING_SUCCESS:
    case types.AMAZON_PRODUCT_DESCRIPTION_SUCCESS:
    // IDEA GENERATION
    case types.NICHE_IDEA_GENERATOR_SUCCESS:
    // IMAGE PROMPTS
    case types.LOGO_DESIGN_IDEAS_SUCCESS:
    case types.AIR_ART_SUCCESS:
    // REPURPOSE CONTENT
    case types.VIDEO_TO_ARTICLE_CONVERTER_SUCCESS:
    case types.ARTICLE_TO_VIDEO_SCRIPT_CONVERTER_SUCCESS:
    case types.BLOG_TO_REELS_SCRIPT_SUCCESS:
    case types.YOUTUBE_VIDEO_TO_BLOGPOST_SUCCESS:
    // HR TOOLS
    case types.JOB_DESCRIPTION_GENERATOR_SUCCESS:
    case types.INTERVIEW_SCHEDULING_EMAIL_GENERATOR_SUCCESS:
    case types.EMPLOYEE_CONFIRMATION_EMAIL_SUCCESS:
    case types.ONBOARDING_PROCESS_EMAIL_SUCCESS:
    case types.JOB_REJECTION_EMAIL_SUCCESS:
    case types.EMPLOYEE_SURVEY_QUESTIONAIRE_GENERATOR_SUCCESS:
    case types.EMPLOYEE_REFERRAL_EMAIL_GENERATOR_SUCCESS:
    case types.EXIT_INTERVIEW_QUESTIONNAIRE_GENERATOR_SUCCESS:
    case types.INTERVIEW_ASSESMENT_QUESTIONNAIRE_GENERATOR_SUCCESS:
    case types.INTERVIEW_OR_AI_FEEDBACK_SUCCESS:
    case types.FUN_FRIDAY_IDEAS_SUCCESS:
    case types.POTENTIAL_CANDIDATE_REACHOUT_EMAIL_GENERATOR_SUCCESS:
    // MUSIC TOOLS
    case types.SONG_LYRICS_DESIGNER_SUCCESS:
    // WEB STORY
    case types.GENERATE_WEB_STORY_SUCCESS:

    // UPLOAD FILE
    case types.UPLOAD_SUCCESS:

    // DELETE CHAT HISTORY SUCCESS
    case types.DELETE_CHAT_HISTORY_SUCCESS:

    // DELETE ALL CHAT HISTORY SUCCESS
    case types.DELETE_ALL_CHAT_HISTORY_SUCCESS:

    // CHAT HISTORY SUCCESS
    case types.GET_CHAT_HISTORY_SUCCESS:
    // NEW CHAT SUCCESS
    case types.NEW_CHAT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isAuth: true,
        allFiles: payload,
        allChat: payload,
      };
    // SINGLE CHAT HISTORY SUCCESS
    case types.GET_SINGLE_CHAT_HISTORY_SUCCESS:
      return {
        ...state,
        isLoading: false,
        singleChatHistory: payload.messages,
        conversation_id: payload.conversationId,
      };
    // HUMANIZED CONTENT HISTORY SUCCESS
    case types.GET_HUMANIZED_CONTENT_HISTORY_SUCCESS:
      return {
        ...state,
        isLoading: false,
        humanizedContentHistory: payload,
      };

    // PERFORM HUMANIZED CONTENT REQUEST
    case types.PERFORM_HUMANIZED_CONTENT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        humanizedContent: payload,
      };

    // MAKE HUMANIZED CONTENT SUCCESS
    case types.MAKE_HUMANIZED_CONTENT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        humanizedChat: payload,
      };

    // MAKE HUMANIZED CONTENT SUCCESS
    case types.GET_ALL_MESSAGE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        allChatHistory: payload,
      };

    // GET UPLOADED FILES SUCCESS
    case types.GET_UPLOADED_FILES_SUCCESS:
      return {
        ...state,
        isLoading: false,
        allChatUploadedFiles: payload,
      };

    // ---------------------------------------------------------- FAILURE ---------------------------------------------------------------

    // BLOG TOOLS ACTIONS
    case types.BLOG_TOPIC_IDEA_FAILURE:
    case types.BLOG_OUTLINE_FAILURE:
    case types.BLOG_CONTENT_FAILURE:
    case types.BLOG_IMAGE_BRIEF_FAILURE:
    case types.BLOG_TITLE_GENERATOR_FAILURE:
    case types.BLOG_CONTENT_CALENDAR_FAILURE:
    case types.BLOG_QUICK_CLICK_FAILURE:
    case types.BLOG_REWRITE_ARTICLE_FAILURE:
    case types.BLOG_ADVANCED_POST_FAILURE:
    case types.BLOG_SEO_OPTIMIZED_FAILURE:
    case types.BLOG_HUMAN_WRITTEN_FAILURE:

    // SOCIAL MEDIA TOOLS ACTIONS
    case types.ALL_IN_ONE_SOCIAL_POST_FAILURE:
    case types.HIDDEN_FACT_FINDER_FAILURE:
    case types.SOCIAL_MEDIA_CALENDAR_FAILURE:
    case types.FACEBOOK_POST_FAILURE:
    case types.INSTAGRAM_CAROUSEL_FAILURE:
    case types.INSTAGRAM_CAPTION_FAILURE:
    case types.LINKEDIN_POST_FAILURE:
    case types.PINTEREST_PIN_FAILURE:
    case types.INSTAGRAM_HASHTAG_GENERATOR_FAILURE:
    case types.SCRIPT_FOR_YOUTUBE_VIDEO_FAILURE:
    case types.SCRIPT_FOR_TIKTOK_VIDEO_FAILURE:
    case types.SCRIPT_FOR_INSTAGRAM_REEL_FAILURE:
    case types.TWITTER_POST_FAILURE:
    case types.HOOK_GENERATOR_FAILURE:
    case types.MOTIVATIONAL_POSTS_FAILURE:
    case types.TIKTOK_CAPTION_FAILURE:
    case types.INSTAGRAM_THREADS_GENERATOR_FAILURE:
    case types.REPLIES_FOR_INSTAGRAM_FAILURE:
    case types.REPLIES_FOR_LINKEDIN_FAILURE:
    case types.REPLIES_FOR_TWITTER_FAILURE:
    case types.REPLIES_FOR_FACEBOOK_FAILURE:

    // YOUTUBE TOOLS
    case types.YOUTUBE_IDEA_AND_CONTENT_PLANNER_FAILURE:
    case types.TITLE_AND_THUMBNAIL_IDEAS_FAILURE:
    case types.YT_SCRIPT_CREATOR_FAILURE:
    case types.DESCRIPTION_AND_TAGS_FAILURE:
    case types.TIMESTAMPS_FAILURE:
    case types.SHORTS_AND_REELS_CREATOR_FAILURE:
    case types.EXPLAINER_VIDEO_SCRIPT_FAILURE:
    case types.YOUTUBE_TAG_GENERATOR_FAILURE:

    // SEO TOOLS
    case types.META_TITLE_AND_DESCRIPTION_FAILURE:
    case types.CREATE_TOPICAL_MAP_FAILURE:
    case types.CLICKBAIT_TITLE_GENERATOR_FAILURE:
    case types.QUORA_ANSWER_FAILURE:
    case types.LONG_TAIL_KEYWORD_GENERATOR_FAILURE:
    case types.RELATED_KEYWORD_AND_ONPAGE_SEO_GUIDE_FAILURE:

    // ADVERTISING TOOLS
    case types.AD_COPY_FAILURE:
    case types.GOOGLE_AD_COPY_FAILURE:
    case types.AD_HOOK_CREATOR_FAILURE:
    case types.FACEBOOK_AD_COPY_FAILURE:
    case types.AD_TARGETING_HELPER_FAILURE:
    case types.FIND_USER_PAIN_POINT_FAILURE:
    case types.LINKEDIN_AD_FAILURE:
    case types.TIKTOK_ADS_FAILURE:

    // WRITING ASSISTANT
    case types.ADD_EMOJI_TEXT_FAILURE:
    case types.TEXT_IMPROVER_FAILURE:
    case types.SUMMARIZER_PRO_FAILURE:
    case types.REWRITE_ARTICLE_BYPASS_PLAGIARISM_FAILURE:
    case types.REWRITE_ARTICLE_BYPASS_AI_FAILURE:

    // WEBSITE CONTENT
    case types.DOMAIN_NAME_IDEAS_FAILURE:
    case types.CREATIVE_HOME_PAGE_FAILURE:
    case types.SERVICE_PAGE_CONTENT_FAILURE:
    case types.ABOUT_US_PAGE_CONTENT_FAILURE:
    case types.GET_SERVICE_DESCRIPTIONS_FAILURE:
    case types.INDIVIDUAL_SERVICE_FAILURE:
    case types.LANDING_PAGE_IMAGE_CONTENT_FAILURE:

    // EMAIL TOOLS
    case types.GENERATE_EMAIL_FAILURE:
    case types.REWRITE_EMAIL_FAILURE:
    case types.REPLY_TO_EMAIL_FAILURE:
    case types.SALES_EMAIL_V1_FAILURE:
    case types.SALES_EMAIL_V2_FAILURE:
    case types.PROMOTION_EMAIL_FAILURE:
    case types.EMAIL_SUBJECT_LINE_FAILURE:
    case types.ABANDONED_CART_EMAILS_FAILURE:
    case types.LEAD_MAGNET_IDEAS_FAILURE:
    case types.NEWSLETTER_EMAIL_FAILURE:
    case types.COLD_EMAIL_FAILURE:
    case types.FOLLOW_UP_COLD_EMAIL_FAILURE:

    // APPLICATION TOOLS
    case types.GENERATE_APPLICATION_FAILURE:

    // ECCOMMERCE TOOLS
    case types.PRODUCT_DESCRIPTION_FAILURE:
    case types.TAGLINE_GENERATOR_FAILURE:
    case types.OPTIMIZE_EBAY_LISTING_FAILURE:
    case types.AMAZON_PRODUCT_DESCRIPTION_FAILURE:

    // IDEA GENERATION
    case types.NICHE_IDEA_GENERATOR_FAILURE:

    // IMAGE PROMPTS
    case types.LOGO_DESIGN_IDEAS_FAILURE:
    case types.AIR_ART_FAILURE:

    // REPURPOSE CONTENT
    case types.VIDEO_TO_ARTICLE_CONVERTER_FAILURE:
    case types.ARTICLE_TO_VIDEO_SCRIPT_CONVERTER_FAILURE:
    case types.BLOG_TO_REELS_SCRIPT_FAILURE:
    case types.YOUTUBE_VIDEO_TO_BLOGPOST_FAILURE:

    // HR TOOLS
    case types.JOB_DESCRIPTION_GENERATOR_FAILURE:
    case types.INTERVIEW_SCHEDULING_EMAIL_GENERATOR_FAILURE:
    case types.EMPLOYEE_CONFIRMATION_EMAIL_FAILURE:
    case types.ONBOARDING_PROCESS_EMAIL_FAILURE:
    case types.JOB_REJECTION_EMAIL_FAILURE:
    case types.EMPLOYEE_SURVEY_QUESTIONAIRE_GENERATOR_FAILURE:
    case types.EMPLOYEE_REFERRAL_EMAIL_GENERATOR_FAILURE:
    case types.EXIT_INTERVIEW_QUESTIONNAIRE_GENERATOR_FAILURE:
    case types.INTERVIEW_ASSESMENT_QUESTIONNAIRE_GENERATOR_FAILURE:
    case types.INTERVIEW_OR_AI_FEEDBACK_FAILURE:
    case types.FUN_FRIDAY_IDEAS_FAILURE:
    case types.POTENTIAL_CANDIDATE_REACHOUT_EMAIL_GENERATOR_FAILURE:

    // MUSIC TOOLS
    case types.SONG_LYRICS_DESIGNER_FAILURE:

    // WEB STORY
    case types.GENERATE_WEB_STORY_FAILURE:

    // UPLOAD FILE
    case types.UPLOAD_FAILURE:

    // GET UPLOADED FILES FAILURE
    case types.GET_UPLOADED_FILES_FAILURE:

    // DELETE CHAT HISTORY FAILURE
    case types.DELETE_CHAT_HISTORY_FAILURE:

    // DELETE ALL CHAT HISTORY FAILURE
    case types.DELETE_ALL_CHAT_HISTORY_FAILURE:

    // NEW CHAT FAILURE
    case types.NEW_CHAT_FAILURE:
      return {...state, isLoading: false, isError: true};

    // CHAT HISTORY FAILURE
    case types.GET_CHAT_HISTORY_FAILURE:
      return {...state, isLoading: false, isError: true};

    // HUMANIZED CONTENT HISTORY FAILURE
    case types.GET_HUMANIZED_CONTENT_HISTORY_FAILURE:
      return {...state, isLoading: false, isError: true};

    // MAKE HUMANIZED CONTENT FAILURE
    case types.PERFORM_UNDETECTABLE_SEO_FAILURE:
      return {...state, isLoading: false, isError: true};

    // MAKE HUMANIZED CONTENT FAILURE
    case types.PERFORM_HUMANIZED_CONTENT_FAILURE:
      return {...state, isLoading: false, isError: true};

    // MAKE HUMANIZED CONTENT FAILURE
    case types.MAKE_HUMANIZED_CONTENT_FAILURE:
      return {...state, isLoading: false, isError: true};

    // GET ALL MESSAGES FAILURE
    case types.GET_ALL_MESSAGE_FAILURE:
      return {...state, isLoading: false, isError: true};

    case types.CLEAR_SINGLE_CHAT_HISTORY:
      return {
        ...state,
        singleChatHistory: [],
        conversation_id: '',
      };

    // ALL AI ASSISTANT LIST
    case types.GET_ALL_AI_ASSISTANT_REQUEST:
      // Handle GET_ALL_AI_ASSISTANT_REQUEST action
      return {...state, isLoading: true};
    case types.GET_ALL_AI_ASSISTANT_SUCCESS:
      // Handle GET_ALL_AI_ASSISTANT_SUCCESS action
      return {...state, isLoading: false, allAIAssistantList: payload};
    case types.GET_ALL_AI_ASSISTANT_FAILURE:
      // Handle GET_ALL_AI_ASSISTANT_FAILURE action
      return {...state, isLoading: false, isError: true};

    // DELETE TOOLS LIST
    case types.DELETE_AI_TOOLS_REQUEST:
      // Handle DELETE_AI_TOOLS_REQUEST action
      return {...state, isLoading: true};
    case types.DELETE_AI_TOOLS_SUCCESS:
      // Handle DELETE_AI_TOOLS_SUCCESS action
      return {...state, isLoading: false};
    case types.DELETE_AI_TOOLS_FAILURE:
      // Handle DELETE_AI_TOOLS_FAILURE action
      return {...state, isLoading: false, isError: true};

    case types.PERFORM_UNDETECTABLE_SEO_REQUEST:
      return {...state, loading: true};
    case types.PERFORM_UNDETECTABLE_SEO_SUCCESS:
      return {...state, loading: false, undetectableSeo: payload};
    case types.PERFORM_UNDETECTABLE_SEO_FAILURE:
      return {...state, loading: false, isError: true};

    // ------------------- Handle LOGOUT ------------------------------
    case types.LOGOUT:
      return initialState;

    default:
      return state;
  }
};

export {reducer};
