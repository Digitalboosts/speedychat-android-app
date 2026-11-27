// -------------------------------------------------------------------------------------------------------------------------------------
// Author: Sourav Kumar
// Date: 11-12-2023
// -------------------------------------------------------------------------------------------------------------------------------------

import axios from 'axios';
import * as types from './actionTypes';

import config from '../../../../config/index';
const API_KEY = config.REACT_APP_API_BASE_URL;

// -------------------------------------------------------------------------------------------------------------------------------------
// CHAT WINDOW
// -------------------------------------------------------------------------------------------------------------------------------------

// UPLOAD FILE
export const uploadFile = payload => dispatch => {
  const { formData, token } = payload;
  dispatch({ type: types.UPLOAD_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}fileupload/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then(r => {
      console.log('Data from file upload:', r.data);
      dispatch({ type: 'UPLOAD_SUCCESS', payload: r.data });
      return r;
    })
    .catch(e => {
      console.log('Error from action:', e.response);
      dispatch({ type: types.UPLOAD_FAILURE, payload: e });
      throw e;
    });
};

// Logout
export const clearHistory = () => {
  return dispatch => {
    dispatch({ type: types.CLEAR_SINGLE_CHAT_HISTORY });
    return 'history cleared';
  };
};

// GET UPLOADED FILES LIST
export const getUploadedFilesList = payload => dispatch => {
  console.log('payload:', payload);
  dispatch({ type: types.GET_UPLOADED_FILES_REQUEST });
  return axios
    .get(`${API_KEY}getallfiles/`, {
      headers: {
        Authorization: `Bearer ${payload}`,
      },
    })
    .then(res => {
      console.log('uploadedFilesList:', res);
      dispatch({
        type: types.GET_UPLOADED_FILES_SUCCESS,
        payload: res.data.data,
      });
      return res;
    })
    .catch(err => {
      console.log('uploadedFilesListError:', err);
      dispatch({ type: types.GET_UPLOADED_FILES_FAILURE, payload: err });
      throw err;
    });
};

// NEW CHAT
export const newChat = (token, payload) => dispatch => {
  console.log('Token:', token);
  console.log('Payload:', payload);

  dispatch({ type: types.NEW_CHAT_REQUEST });

  return axios
    .post(`${API_KEY}new/chat/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log('newChatRes:', res);
      dispatch({ type: types.NEW_CHAT_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      console.log('newChatError:', err);
      dispatch({ type: types.NEW_CHAT_FAILURE, payload: err });
      throw err;
    });
};

// GET ALL CHAT LIST ID
export const getAllChatIdHistory = (token:any, id:any) => async (dispatch:any) => {
  console.log("check_id:", id);
  dispatch({ type: types.GET_CHAT_HISTORY_REQUEST });
  try {
    const res = await axios.get(`${API_KEY}get/chat/history_by_id?chat_id=${id}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    });

    console.log('chatHistory Response:', res);
    dispatch({ type: types.GET_CHAT_HISTORY_SUCCESS, payload: res.data.msg });
    return res;
  } catch (err) {
    console.log('chatHistory ListError:', err);
    dispatch({ type: types.GET_CHAT_HISTORY_FAILURE, payload: err });
    throw err;
  }
};


// GET ALL MESSAGE
export const getAllMessages = (token, id) => async dispatch => {
  console.log('Token:', token);

  dispatch({ type: types.GET_ALL_MESSAGE_REQUEST });

  try {
    const response = await axios.get(
      `${API_KEY}chat/history_by_id?chat_id=${id}`,
      {
        headers: {
          Authorization: `Bearer ${token.access}`,
        },
      },
    );

    console.log('chatHistory Response:', response);
    dispatch({
      type: types.GET_ALL_MESSAGE_SUCCESS,
      payload: response.data.data,
    });
    return response;
  } catch (err) {
    console.log('chatHistory ListError:', err);
    dispatch({ type: types.GET_ALL_MESSAGE_FAILURE, payload: err });
    throw err;
  }
};

// MAKE HUMANIZED CONTENT
export const makeHumanizedContent = (token, params) => dispatch => {
  console.log('Payload:', token.access, params);
  dispatch({ type: types.MAKE_HUMANIZED_CONTENT_REQUEST });

  return axios
    .post(`${API_KEY}humanized/content/`, params, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log('humanized content Response:', res);
      dispatch({ type: types.MAKE_HUMANIZED_CONTENT_SUCCESS, payload: res });
      return res;
    })
    .catch(err => {
      console.error('humanized content Error:', err);
      dispatch({ type: types.MAKE_HUMANIZED_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// GET HUMANIZED CONTENT HISTORY
export const getAllHumanizedContentHistory = token => dispatch => {
  dispatch({ type: types.GET_HUMANIZED_CONTENT_HISTORY_REQUEST });
  return axios
    .get(`${API_KEY}get/humanized/data/`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log('humanized content Response:', res);
      dispatch({
        type: types.GET_HUMANIZED_CONTENT_HISTORY_SUCCESS,
        payload: res.data.chat_data,
      });
      return res.data.chat_data;
    })
    .catch(err => {
      console.log('humanized content Error:', err);
      dispatch({
        type: types.GET_HUMANIZED_CONTENT_HISTORY_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// PERFORM UNDETECTABLE SEO
export const performUndetectableSeoAction =
  (token: any, params: any) => dispatch => {
    console.log('Token and Params:', token, params); // Debugging log

    dispatch({ type: types.PERFORM_UNDETECTABLE_SEO_REQUEST });

    return axios
      .post(`${API_KEY}undetectable/seo/`, params, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.access}`,
        },
      })
      .then(res => {
        console.log('Undetectable SEO Response:', res);
        dispatch({ type: types.PERFORM_UNDETECTABLE_SEO_SUCCESS, payload: res });
        return res;
      })
      .catch(err => {
        console.error('Undetectable SEO Error:', err);
        dispatch({ type: types.PERFORM_UNDETECTABLE_SEO_FAILURE, payload: err });
        throw err;
      });
  };

// GET SINGLE CHAT ID HISTORY
export const getSingleChatHistory = (token, id) => dispatch => {
  dispatch({ type: types.GET_SINGLE_CHAT_HISTORY_REQUEST });

  return axios
    .get(`${API_KEY}get/chat/history_by_id?conversation_id=${id}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log('getSingleChatHistory Response:', res.data);
      const transformedMessages = res.data.msg?.map(item => {
        const userMessage = { isUser: true, text: item.question };
        const replyMessage = { isUser: false, text: item.answer };

        return [userMessage, replyMessage];
      });
      const formattedMessages = [].concat(...transformedMessages);
      dispatch({
        type: types.GET_SINGLE_CHAT_HISTORY_SUCCESS,
        payload: {
          messages: formattedMessages,
          conversationId: res.data.msg[0].conversation_id,
        },
      });
      return res;
    })
    .catch(err => {
      console.error('getSingleChatHistory Error:', err);

      let errorMessage = 'An error occurred while fetching chat history.';

      if (err.response) {
        // The request was made, but the server responded with a non-2xx status code
        errorMessage = `Server responded with status ${err.response.status}.`;
        console.error('Server response data:', err.response.data);
      } else if (err.request) {
        // The request was made but no response was received
        errorMessage = 'No response received from the server.';
        console.error('Request details:', err.request);
      } else {
        // Something happened in setting up the request that triggered an Error
        errorMessage = `Error setting up the request: ${err.message}`;
      }

      dispatch({
        type: types.GET_SINGLE_CHAT_HISTORY_FAILURE,
        payload: errorMessage,
      });
      throw err; // Rethrow the error for further handling if needed
    });
};

export const deleteSingleChatHistory = (token, chatId) => dispatch => {
  dispatch({ type: types.DELETE_CHAT_HISTORY_REQUEST });
  return axios
    .delete(`${API_KEY}delete/chat/heading?conversation_id=${chatId}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      console.log('getdeleteSingleChatHistoryResponse:', res);
      dispatch({ type: types.DELETE_CHAT_HISTORY_SUCCESS });
      return res;
    })
    .catch(err => {
      console.log('getAllAIToolsError:', err);
      dispatch({ type: types.DELETE_CHAT_HISTORY_FAILURE });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// AI TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------
// Get all AI Assistant
export const getAllAITools = payload => dispatch => {
  const { token } = payload;
  console.log('AI:checkingTheDataIsComingCorect:', token);
  dispatch({ type: types.GET_ALL_AI_ASSISTANT_REQUEST });
  return axios
    .get(`${API_KEY}ai_assistent/crud/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('getAllAIToolsResponse:', res.data);
      dispatch({ type: types.GET_ALL_AI_ASSISTANT_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      console.log('getAllAIToolsError:', err);
      dispatch({ type: types.GET_ALL_AI_ASSISTANT_FAILURE });
      return err;
    });
};

// Delete single/multiple AI Tools Files
export const deleteAIToolsRes = (payload) => (dispatch) => {
  const { id, token } = payload;
  console.log('checkingTheDataIsComingCorrect:', id, token);

  // Convert id array to a JSON string
  const assistentId = JSON.stringify(id);
  console.log("isds:", assistentId)

  dispatch({ type: types.DELETE_AI_TOOLS_REQUEST });

  const options = {
    method: 'delete',
    url: `${API_KEY}ai_assistent/crud/?Assistent_id=${assistentId}`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  return axios
    .request(options)
    .then((res) => {
      console.log('deleteAIToolsResResponse:', res);
      dispatch({ type: types.DELETE_AI_TOOLS_SUCCESS });
      return res;
    })
    .catch((err) => {
      console.log('deleteAIToolsResError:', err);
      dispatch({ type: types.DELETE_AI_TOOLS_FAILURE, error: err });
      return Promise.reject(err);
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// BLOG TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. BLOG TOPIC IDEA
export const blogTopicIdea = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_TOPIC_IDEA_REQUEST });
  return axios
    .post(`${API_KEY}blog/topic/ideas/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogTopicIdea:', res);
      dispatch({ type: types.BLOG_TOPIC_IDEA_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogTopicIdeaError:', err);
      dispatch({ type: types.BLOG_TOPIC_IDEA_FAILURE, payload: err });
      throw err;
    });
};

// 2. BLOG OUTLINE IDEA
export const blogOutline = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_OUTLINE_REQUEST });
  return axios
    .post(`${API_KEY}blog/outline/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogOutline:', res.data.msg);
      dispatch({ type: types.BLOG_OUTLINE_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogOutlineError:', err);
      dispatch({ type: types.BLOG_OUTLINE_FAILURE, payload: err });
      throw err;
    });
};

// 3. BLOG CONTENT
export const blogContent = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_CONTENT_REQUEST });
  return axios
    .post(`${API_KEY}blog/content/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogContent:', res.data.msg);
      dispatch({ type: types.BLOG_CONTENT_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogContentError:', err);
      dispatch({ type: types.BLOG_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// 4. BLOG IMAGE BRIEF
export const blogImageBrief = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_IMAGE_BRIEF_REQUEST });
  return axios
    .post(`${API_KEY}blog/image/brief/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogImageBrief:', res.data.msg);
      dispatch({ type: types.BLOG_IMAGE_BRIEF_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogImageBriefError:', err);
      dispatch({ type: types.BLOG_IMAGE_BRIEF_FAILURE, payload: err });
      throw err;
    });
};

// 5. BLOG TITLE GENERATOR
export const blogTitleGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_TITLE_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}blog/title/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogImageBrief:', res.data.msg);
      dispatch({
        type: types.BLOG_TITLE_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('blogImageBriefError:', err);
      dispatch({ type: types.BLOG_TITLE_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 6. BLOG CONTENT CALENDADR
export const blogContentCalendar = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_CONTENT_CALENDAR_REQUEST });
  return axios
    .post(`${API_KEY}blog/content/calendar/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogContentCalendar:', res.data.msg);
      dispatch({
        type: types.BLOG_CONTENT_CALENDAR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('blogContentCalendarError:', err);
      dispatch({ type: types.BLOG_CONTENT_CALENDAR_FAILURE, payload: err });
      throw err;
    });
};

// 7. BLOG QUICK CLICK
export const blogQuickClick = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_QUICK_CLICK_REQUEST });
  return axios
    .post(`${API_KEY}blog/quick/click/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogQuickClick:', res.data.msg);
      dispatch({ type: types.BLOG_QUICK_CLICK_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogQuickClickError:', err);
      dispatch({ type: types.BLOG_QUICK_CLICK_FAILURE, payload: err });
      throw err;
    });
};

// 8. BLOG REWRITE ARTICLE
export const blogRewriteArticle = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_REWRITE_ARTICLE_REQUEST });
  return axios
    .post(`${API_KEY}blog/rewrite/article/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogRewriteArticle:', res.data.msg);
      dispatch({
        type: types.BLOG_REWRITE_ARTICLE_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('blogRewriteArticleError:', err);
      dispatch({ type: types.BLOG_REWRITE_ARTICLE_FAILURE, payload: err });
      throw err;
    });
};

// 9. BLOG ADVANCED POST
export const blogAdvancedPost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_ADVANCED_POST_REQUEST });
  return axios
    .post(`${API_KEY}blog/advanced/post/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogAdvancedPost:', res.data.msg);
      dispatch({ type: types.BLOG_ADVANCED_POST_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogAdvancedPostError:', err);
      dispatch({ type: types.BLOG_ADVANCED_POST_FAILURE, payload: err });
      throw err;
    });
};

// 10. BLOG SEO OPTIMIZED
export const blogSeoOptimizedPost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_SEO_OPTIMIZED_REQUEST });
  return axios
    .post(`${API_KEY}blog/seo/optimized/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogSeoOptimizedPost:', res.data.msg);
      dispatch({ type: types.BLOG_SEO_OPTIMIZED_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogSeoOptimizedPostError:', err);
      dispatch({ type: types.BLOG_SEO_OPTIMIZED_FAILURE, payload: err });
      throw err;
    });
};

// 11. BLOG HUMAN WRITTEN
export const blogHumanWritten = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_HUMAN_WRITTEN_REQUEST });
  return axios
    .post(`${API_KEY}blog/human/written/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogHumanWritten:', res.data.msg);
      dispatch({ type: types.BLOG_HUMAN_WRITTEN_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('blogHumanWrittenError:', err);
      dispatch({ type: types.BLOG_HUMAN_WRITTEN_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// SOCIAL MEDIA TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. ALL IN ONE SOCIAL POST
export const allInOneSocialPost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.ALL_IN_ONE_SOCIAL_POST_REQUEST });
  return axios
    .post(`${API_KEY}social/post/allinone/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('allInOneSocialPost:', res.data.msg);
      dispatch({
        type: types.ALL_IN_ONE_SOCIAL_POST_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('allInOneSocialPostError:', err);
      dispatch({ type: types.ALL_IN_ONE_SOCIAL_POST_FAILURE, payload: err });
      throw err;
    });
};

// 2. HIDDEN FACT FINDER
export const hiddenFactFinder = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.HIDDEN_FACT_FINDER_REQUEST });
  return axios
    .post(`${API_KEY}social/fact/finder/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('hiddenFactFinder:', res.data.msg);
      dispatch({ type: types.HIDDEN_FACT_FINDER_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('hiddenFactFinderError:', err);
      dispatch({ type: types.HIDDEN_FACT_FINDER_FAILURE, payload: err });
      throw err;
    });
};

// 3. SOCIAL MEDIA CALENDAR
export const socialMediaCalendar = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SOCIAL_MEDIA_CALENDAR_REQUEST });
  return axios
    .post(`${API_KEY}social/media/calendar/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('socialMediaCalendar:', res.data.msg);
      dispatch({
        type: types.SOCIAL_MEDIA_CALENDAR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('socialMediaCalendarError:', err);
      dispatch({ type: types.SOCIAL_MEDIA_CALENDAR_FAILURE, payload: err });
      throw err;
    });
};

// 4. FACEBOOK POST
export const facebookPost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.FACEBOOK_POST_REQUEST });
  return axios
    .post(`${API_KEY}social/facebook/post/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('facebookPost:', res.data.msg);
      dispatch({ type: types.FACEBOOK_POST_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('facebookPosTError:', err);
      dispatch({ type: types.FACEBOOK_POST_FAILURE, payload: err });
      throw err;
    });
};

// 5. INSTAGRAM CAROUSEL
export const instagramCarousel = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INSTAGRAM_CAROUSEL_REQUEST });
  return axios
    .post(`${API_KEY}social/instagram/carousel/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('instagramCarousel:', res.data.msg);
      dispatch({ type: types.INSTAGRAM_CAROUSEL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('instagramCarouselError:', err);
      dispatch({ type: types.INSTAGRAM_CAROUSEL_FAILURE, payload: err });
      throw err;
    });
};

// 6. INSTAGRAM CAPTION
export const instagramCaption = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INSTAGRAM_CAPTION_REQUEST });
  return axios
    .post(`${API_KEY}social/instagram/caption/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('instagramCaption:', res.data.msg);
      dispatch({ type: types.INSTAGRAM_CAPTION_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('instagramCaptionError:', err);
      dispatch({ type: types.INSTAGRAM_CAPTION_FAILURE, payload: err });
      throw err;
    });
};

// 7. LINKEDIN POST
export const linkedinPost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.LINKEDIN_POST_REQUEST });
  return axios
    .post(`${API_KEY}social/linkedIn/post/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('linkedinPost:', res.data.msg);
      dispatch({ type: types.LINKEDIN_POST_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('linkedinPostError:', err);
      dispatch({ type: types.LINKEDIN_POST_FAILURE, payload: err });
      throw err;
    });
};

// 8. PINTEREST PIN
export const pinterestPin = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.PINTEREST_PIN_REQUEST });
  return axios
    .post(`${API_KEY}social/pinterest/pin/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('pinterestPin:', res.data.msg);
      dispatch({ type: types.PINTEREST_PIN_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('pinterestPinError:', err);
      dispatch({ type: types.PINTEREST_PIN_FAILURE, payload: err });
      throw err;
    });
};

// 9. INSTAGRAM HASHTAG GENERATOR
export const instagramHashtagGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INSTAGRAM_HASHTAG_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}social/instagram/hashtag/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('instagramHashtagGenerator:', res.data.msg);
      dispatch({
        type: types.INSTAGRAM_HASHTAG_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('instagramHashtagGeneratorError:', err);
      dispatch({ type: types.INSTAGRAM_HASHTAG_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 10. SCRIPT FOR YOUTUBE VIDEO
export const youtubeScript = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SCRIPT_FOR_YOUTUBE_VIDEO_REQUEST });
  return axios
    .post(`${API_KEY}social/youtube/video/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('youtubeScript:', res.data.msg);
      dispatch({
        type: types.SCRIPT_FOR_YOUTUBE_VIDEO_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('youtubeScriptError:', err);
      dispatch({ type: types.SCRIPT_FOR_YOUTUBE_VIDEO_FAILURE, payload: err });
      throw err;
    });
};

// 11. SCRIPT FOR TIKTOK VIDEO
export const tiktokScript = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SCRIPT_FOR_TIKTOK_VIDEO_REQUEST });
  return axios
    .post(`${API_KEY}social/tiktok/video/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('tiktokScript:', res.data.msg);
      dispatch({
        type: types.SCRIPT_FOR_TIKTOK_VIDEO_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('tiktokScriptError:', err);
      dispatch({ type: types.SCRIPT_FOR_TIKTOK_VIDEO_FAILURE, payload: err });
      throw err;
    });
};

// 12. SCRIPT FOR INSTAGRAM REEL
export const instagramReelsScript = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SCRIPT_FOR_INSTAGRAM_REEL_REQUEST });
  return axios
    .post(`${API_KEY}social/instagram/reel/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('instagramReelsScript:', res.data.msg);
      dispatch({
        type: types.SCRIPT_FOR_INSTAGRAM_REEL_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('instagramReelsScriptError:', err);
      dispatch({ type: types.SCRIPT_FOR_INSTAGRAM_REEL_FAILURE, payload: err });
      throw err;
    });
};

// 13. TWITTER POST
export const twitterPost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TWITTER_POST_REQUEST });
  return axios
    .post(`${API_KEY}social/twitter/post/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('twitterPost:', res.data.msg);
      dispatch({ type: types.TWITTER_POST_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('twitterPostError:', err);
      dispatch({ type: types.TWITTER_POST_FAILURE, payload: err });
      throw err;
    });
};

// 14. HOOK GENERATOR
export const hookGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.HOOK_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}social/hook/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('hookGenerator:', res.data.msg);
      dispatch({ type: types.HOOK_GENERATOR_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('hookGeneratorError:', err);
      dispatch({ type: types.HOOK_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 15. MOTIVATIONAL POSTS
export const motivationalPosts = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.MOTIVATIONAL_POSTS_REQUEST });
  return axios
    .post(`${API_KEY}social/motivational/posts/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('motivationalPosts:', res.data.msg);
      dispatch({ type: types.MOTIVATIONAL_POSTS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('motivationalPostsError:', err);
      dispatch({ type: types.MOTIVATIONAL_POSTS_FAILURE, payload: err });
      throw err;
    });
};

// 16. TIKTOK CAPTION
export const tiktokCaption = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TIKTOK_CAPTION_REQUEST });
  return axios
    .post(`${API_KEY}social/tiktok/captions/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('tiktokCaption:', res.data.msg);
      dispatch({ type: types.TIKTOK_CAPTION_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('tiktokCaptionError:', err);
      dispatch({ type: types.TIKTOK_CAPTION_FAILURE, payload: err });
      throw err;
    });
};

// 17. INSTAGRAM THREADS GENERATOR
export const instagramThreadsGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INSTAGRAM_THREADS_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}social/threads/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('instagramThreadsGenerator:', res.data.msg);
      dispatch({
        type: types.INSTAGRAM_THREADS_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('instagramThreadsGeneratorError:', err);
      dispatch({ type: types.INSTAGRAM_THREADS_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 18. REPLIES FOR INSTAGRAM
export const repliesForInstagram = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REPLIES_FOR_INSTAGRAM_REQUEST });
  return axios
    .post(`${API_KEY}social/instagram/replies/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('repliesForInstagram:', res.data.msg);
      dispatch({
        type: types.REPLIES_FOR_INSTAGRAM_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('repliesForInstagramError:', err);
      dispatch({ type: types.REPLIES_FOR_INSTAGRAM_FAILURE, payload: err });
      throw err;
    });
};

// 19. REPLIES FOR LINKEDIN
export const repliesForLinkedin = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REPLIES_FOR_LINKEDIN_REQUEST });
  return axios
    .post(`${API_KEY}social/linkedin/replies/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('repliesForLinkedin:', res.data.msg);
      dispatch({
        type: types.REPLIES_FOR_LINKEDIN_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('repliesForLinkedinError:', err);
      dispatch({ type: types.REPLIES_FOR_LINKEDIN_FAILURE, payload: err });
      throw err;
    });
};

// 20. REPLIES FOR TWITTER
export const repliesForTwitter = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REPLIES_FOR_TWITTER_REQUEST });
  return axios
    .post(`${API_KEY}social/twitter/replies/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('repliesForTwitter:', res.data.msg);
      dispatch({
        type: types.REPLIES_FOR_TWITTER_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('repliesForTwitterError:', err);
      dispatch({ type: types.REPLIES_FOR_TWITTER_FAILURE, payload: err });
      throw err;
    });
};

// 21. REPLIES FOR FACEBOOK
export const repliesForFacebook = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REPLIES_FOR_FACEBOOK_REQUEST });
  return axios
    .post(`${API_KEY}social/facebook/replies/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('repliesForFacebook:', res.data.msg);
      dispatch({
        type: types.REPLIES_FOR_FACEBOOK_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('repliesForFacebookError:', err);
      dispatch({ type: types.REPLIES_FOR_FACEBOOK_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// YOUTUBE TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. YOUTUBE IDEA AND CONTENT PLANNER
export const ytIdeaAndContentPlanner = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.YOUTUBE_IDEA_AND_CONTENT_PLANNER_REQUEST });
  return axios
    .post(`${API_KEY}yt/content_planner/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytIdeaAndContentPlanner:', res.data.msg);
      dispatch({
        type: types.YOUTUBE_IDEA_AND_CONTENT_PLANNER_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('ytIdeaAndContentPlannerError:', err);
      dispatch({
        type: types.YOUTUBE_IDEA_AND_CONTENT_PLANNER_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// 2. TITLE AND THUMBNAIL IDEAS
export const ytTitleAndThumbnail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TITLE_AND_THUMBNAIL_IDEAS_REQUEST });
  return axios
    .post(`${API_KEY}yt/title/thumbnail/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytTitleAndThumbnail:', res.data.msg);
      dispatch({
        type: types.TITLE_AND_THUMBNAIL_IDEAS_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('ytTitleAndThumbnailrError:', err);
      dispatch({ type: types.TITLE_AND_THUMBNAIL_IDEAS_FAILURE, payload: err });
      throw err;
    });
};

// 3. YT SCRIPT CREATOR
export const ytScriptCreator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.YT_SCRIPT_CREATOR_REQUEST });
  return axios
    .post(`${API_KEY}yt/script/creator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytScriptCreator:', res.data.msg);
      dispatch({ type: types.YT_SCRIPT_CREATOR_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('ytScriptCreatorError:', err);
      dispatch({ type: types.YT_SCRIPT_CREATOR_FAILURE, payload: err });
      throw err;
    });
};

// 4. DESCRIPTION AND TAGS
export const ytDescAndTags = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.DESCRIPTION_AND_TAGS_REQUEST });
  return axios
    .post(`${API_KEY}yt/description/tags/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytDescAndTags:', res.data.msg);
      dispatch({
        type: types.DESCRIPTION_AND_TAGS_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('ytDescAndTagsError:', err);
      dispatch({ type: types.DESCRIPTION_AND_TAGS_FAILURE, payload: err });
      throw err;
    });
};

// 5. TIMESTAMPS
export const ytTimestamps = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TIMESTAMPS_REQUEST });
  return axios
    .post(`${API_KEY}yt/timestamps/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytTimestamps:', res.data.msg);
      dispatch({ type: types.TIMESTAMPS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('ytTimestampsError:', err);
      dispatch({ type: types.TIMESTAMPS_FAILURE, payload: err });
      throw err;
    });
};

// 6. SHORTS AND REELS CREATOR
export const ytShortsAndReels = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SHORTS_AND_REELS_CREATOR_REQUEST });
  return axios
    .post(`${API_KEY}yt/shorts/reels/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytShortsAndReels:', res.data.msg);
      dispatch({
        type: types.SHORTS_AND_REELS_CREATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('ytShortsAndReelsError:', err);
      dispatch({ type: types.SHORTS_AND_REELS_CREATOR_FAILURE, payload: err });
      throw err;
    });
};

// 7. EXPLAINER VIDEO SCRIPT
export const ytExplainerVideoScript = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.EXPLAINER_VIDEO_SCRIPT_REQUEST });
  return axios
    .post(`${API_KEY}yt/explainer/video/script/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytExplainerVideoScript:', res.data.msg);
      dispatch({
        type: types.EXPLAINER_VIDEO_SCRIPT_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('ytExplainerVideoScriptError:', err);
      dispatch({ type: types.EXPLAINER_VIDEO_SCRIPT_FAILURE, payload: err });
      throw err;
    });
};

// 8. YOUTUBE TAG GENERATOR
export const ytTagGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.YOUTUBE_TAG_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}yt/tag/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('ytTagGenerator:', res.data.msg);
      dispatch({
        type: types.YOUTUBE_TAG_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('ytTagGeneratorError:', err);
      dispatch({ type: types.YOUTUBE_TAG_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// SEO TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. META TITLE AND DESCRIPTION
export const metaTileAndDesc = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.META_TITLE_AND_DESCRIPTION_REQUEST });
  return axios
    .post(`${API_KEY}seo/meta/descriptions/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('metaTileAndDesc:', res.data.msg);
      dispatch({
        type: types.META_TITLE_AND_DESCRIPTION_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('metaTileAndDescError:', err);
      dispatch({ type: types.META_TITLE_AND_DESCRIPTION_FAILURE, payload: err });
      throw err;
    });
};

// 2. CREATE TOPICAL MAP
export const createTopicalMap = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.CREATE_TOPICAL_MAP_REQUEST });
  return axios
    .post(`${API_KEY}seo/create/topical_map/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('createTopicalMap:', res.data.msg);
      dispatch({ type: types.CREATE_TOPICAL_MAP_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('createTopicalMapError:', err);
      dispatch({ type: types.CREATE_TOPICAL_MAP_FAILURE, payload: err });
      throw err;
    });
};

// 3. CLICKBAIT TITLE GENERATOR
export const clickbaitTitleGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.CLICKBAIT_TITLE_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}seo/clickbait/title/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('clickbaitTitleGenerator:', res.data.msg);
      dispatch({
        type: types.CLICKBAIT_TITLE_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('clickbaitTitleGeneratorError:', err);
      dispatch({ type: types.CLICKBAIT_TITLE_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 4. QUORA ANSWER
export const quoraAnswer = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.QUORA_ANSWER_REQUEST });
  return axios
    .post(`${API_KEY}seo/quora/answer/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('quoraAnswer:', res.data.msg);
      dispatch({ type: types.QUORA_ANSWER_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('quoraAnswerError:', err);
      dispatch({ type: types.QUORA_ANSWER_FAILURE, payload: err });
      throw err;
    });
};

// 5. LONG TAIL KEYWORD GENERATOR
export const longTailKeywordGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.LONG_TAIL_KEYWORD_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}seo/long_tail/keyword/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('longTailKeywordGenerator:', res.data.msg);
      dispatch({
        type: types.LONG_TAIL_KEYWORD_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('longTailKeywordGeneratorError:', err);
      dispatch({ type: types.LONG_TAIL_KEYWORD_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 6. RELATED KEYWORD AND ONPAGE SEO GUIDE
export const relatedKeywordAndOnpageSeoGuide = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.RELATED_KEYWORD_AND_ONPAGE_SEO_GUIDE_REQUEST });
  return axios
    .post(`${API_KEY}seo/on_page_SEO/guide/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('relatedKeywordAndOnpageSeoGuide:', res.data.msg);
      dispatch({
        type: types.RELATED_KEYWORD_AND_ONPAGE_SEO_GUIDE_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('relatedKeywordAndOnpageSeoGuideError:', err);
      dispatch({
        type: types.RELATED_KEYWORD_AND_ONPAGE_SEO_GUIDE_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// ADVERTISING TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. AD COPY
export const adCopy = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.AD_COPY_REQUEST });
  return axios
    .post(`${API_KEY}advertising/ad_copy/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('adCopy:', res.data.msg);
      dispatch({ type: types.AD_COPY_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('adCopyError:', err);
      dispatch({ type: types.AD_COPY_FAILURE, payload: err });
      throw err;
    });
};

// 2. GOOGLE AD COPY
export const googleAdCopy = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.GOOGLE_AD_COPY_REQUEST });
  return axios
    .post(`${API_KEY}advertising/google_ad_copy/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('googleAdCopy:', res.data.msg);
      dispatch({ type: types.GOOGLE_AD_COPY_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('googleAdCopyError:', err);
      dispatch({ type: types.GOOGLE_AD_COPY_FAILURE, payload: err });
      throw err;
    });
};

// 3. AD HOOK CREATOR
export const adHookCreator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.AD_HOOK_CREATOR_REQUEST });
  return axios
    .post(`${API_KEY}advertising/hook/creator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('adHookCreator:', res.data.msg);
      dispatch({ type: types.AD_HOOK_CREATOR_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('adHookCreatorError:', err);
      dispatch({ type: types.AD_HOOK_CREATOR_FAILURE, payload: err });
      throw err;
    });
};

// 4. FACEBOOK AD COPY
export const fbAdCopy = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.FACEBOOK_AD_COPY_REQUEST });
  return axios
    .post(`${API_KEY}advertising/facebook/ad/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('fbAdCopy:', res.data.msg);
      dispatch({ type: types.FACEBOOK_AD_COPY_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('fbAdCopyError:', err);
      dispatch({ type: types.FACEBOOK_AD_COPY_FAILURE, payload: err });
      throw err;
    });
};

// 5. AD TARGETING HELPER
export const adTargetingHelper = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.AD_TARGETING_HELPER_REQUEST });
  return axios
    .post(`${API_KEY}advertising/targeting/helper/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('adTargetingHelper:', res.data.msg);
      dispatch({
        type: types.AD_TARGETING_HELPER_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('adTargetingHelperError:', err);
      dispatch({ type: types.AD_TARGETING_HELPER_FAILURE, payload: err });
      throw err;
    });
};

// 6. FIND YOUR PAIN POINT
export const findYourPainPoint = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.FIND_USER_PAIN_POINT_REQUEST });
  return axios
    .post(`${API_KEY}advertising/user/pain/point/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('findYourPainPoint:', res.data.msg);
      dispatch({
        type: types.FIND_USER_PAIN_POINT_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('findYourPainPointError:', err);
      dispatch({ type: types.FIND_USER_PAIN_POINT_FAILURE, payload: err });
      throw err;
    });
};

// 7. LNKEDIN AD
export const linkedinAd = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.LINKEDIN_AD_REQUEST });
  return axios
    .post(`${API_KEY}advertising/linkedIn/ad/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('linkedinAd:', res.data.msg);
      dispatch({ type: types.LINKEDIN_AD_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('linkedinAdError:', err);
      dispatch({ type: types.LINKEDIN_AD_FAILURE, payload: err });
      throw err;
    });
};

// 8. TIKTOK ADS
export const tiktokAds = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TIKTOK_ADS_REQUEST });
  return axios
    .post(`${API_KEY}advertising/tiktok/ads/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('tiktokAds:', res.data.msg);
      dispatch({ type: types.TIKTOK_ADS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('tiktokAdsError:', err);
      dispatch({ type: types.TIKTOK_ADS_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// WRITING ASSISTANT
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. ADD EMOJI TO TEXT
export const addEmojiToText = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.ADD_EMOJI_TEXT_REQUEST });
  return axios
    .post(`${API_KEY}wa/add_emojis/text/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('addEmojiToText:', res.data.msg);
      dispatch({ type: types.ADD_EMOJI_TEXT_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('addEmojiToTextError:', err);
      dispatch({ type: types.ADD_EMOJI_TEXT_FAILURE, payload: err });
      throw err;
    });
};

// 2. TEXT IMPROVER
export const textImprover = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TEXT_IMPROVER_REQUEST });
  return axios
    .post(`${API_KEY}wa/text/improver/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('textImprover:', res.data.msg);
      dispatch({ type: types.TEXT_IMPROVER_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('textImproverError:', err);
      dispatch({ type: types.TEXT_IMPROVER_FAILURE, payload: err });
      throw err;
    });
};

// 3. SUMMARIZER PRO
export const summarizerPro = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SUMMARIZER_PRO_REQUEST });
  return axios
    .post(`${API_KEY}wa/summarize_pro/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('summarizerPro:', res.data.msg);
      dispatch({ type: types.SUMMARIZER_PRO_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('summarizerProError:', err);
      dispatch({ type: types.SUMMARIZER_PRO_FAILURE, payload: err });
      throw err;
    });
};

// 4. REWRITE ARTICLE BYPASS PLAGIARISM
export const rewriteArticleBypassPlagiarism = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REWRITE_ARTICLE_BYPASS_AI_REQUEST });
  return axios
    .post(`${API_KEY}wa/plagiarism_free/aI_detector/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('rewriteArticleBypassPlagiarism:', res.data.msg);
      dispatch({
        type: types.REWRITE_ARTICLE_BYPASS_AI_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('rewriteArticleBypassPlagiarismError:', err);
      dispatch({ type: types.REWRITE_ARTICLE_BYPASS_AI_FAILURE, payload: err });
      throw err;
    });
};

// 5. REWRITE ARTICLE BYPASS AI
export const rewriteArticleBypassAi = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REWRITE_ARTICLE_BYPASS_AI_REQUEST });
  return axios
    .post(`${API_KEY}wa/rewrite/article/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('rewriteArticleBypassAi:', res.data.msg);
      dispatch({
        type: types.REWRITE_ARTICLE_BYPASS_AI_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('rewriteArticleBypassAiError:', err);
      dispatch({ type: types.REWRITE_ARTICLE_BYPASS_AI_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// WEBSITE CONTENT
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. DOMAIN NAME IDEAS
export const domainNameIdeas = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.DOMAIN_NAME_IDEAS_REQUEST });
  return axios
    .post(`${API_KEY}wc/domain/name/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('domainNameIdeas:', res.data.msg);
      dispatch({ type: types.DOMAIN_NAME_IDEAS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('domainNameIdeasError:', err);
      dispatch({ type: types.DOMAIN_NAME_IDEAS_FAILURE, payload: err });
      throw err;
    });
};

// 2. CREATIVE HOMEPAGE
export const creativeHomepage = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.CREATIVE_HOME_PAGE_REQUEST });
  return axios
    .post(`${API_KEY}wc/creative/home_page/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('creativeHomepage:', res.data.msg);
      dispatch({ type: types.CREATIVE_HOME_PAGE_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('creativeHomepageError:', err);
      dispatch({ type: types.CREATIVE_HOME_PAGE_FAILURE, payload: err });
      throw err;
    });
};

// 3. SERVICE PAGE CONTENT
export const servicePageContent = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SERVICE_PAGE_CONTENT_REQUEST });
  return axios
    .post(`${API_KEY}wc/service_page/content/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('servicePageContent:', res.data.msg);
      dispatch({
        type: types.SERVICE_PAGE_CONTENT_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('servicePageContentError:', err);
      dispatch({ type: types.SERVICE_PAGE_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// 4. ABOUT US PAGE CONTENT
export const aboutUsPageContent = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.ABOUT_US_PAGE_CONTENT_REQUEST });
  return axios
    .post(`${API_KEY}wc/about_us/page/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('aboutUsPageContent:', res.data.msg);
      dispatch({
        type: types.ABOUT_US_PAGE_CONTENT_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('aboutUsPageContentError:', err);
      dispatch({ type: types.ABOUT_US_PAGE_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// 5. GET SERVICE DESCRIPTIONS
export const getServicesDescriptions = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.GET_SERVICE_DESCRIPTIONS_REQUEST });
  return axios
    .post(`${API_KEY}wc/get_service/descriptions/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('getServicesDescriptions:', res.data.msg);
      dispatch({
        type: types.GET_SERVICE_DESCRIPTIONS_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('getServicesDescriptionsError:', err);
      dispatch({ type: types.GET_SERVICE_DESCRIPTIONS_FAILURE, payload: err });
      throw err;
    });
};

// 6. INDIVIDUAL SERVICE
export const individualService = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INDIVIDUAL_SERVICE_REQUEST });
  return axios
    .post(`${API_KEY}wc/individual/service_full_page/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('individualService:', res.data.msg);
      dispatch({ type: types.INDIVIDUAL_SERVICE_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('individualServiceError:', err);
      dispatch({ type: types.INDIVIDUAL_SERVICE_FAILURE, payload: err });
      throw err;
    });
};

// 7. LANDING PAGE IMAGE CONTENT
export const landingPageImageContent = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.LANDING_PAGE_IMAGE_CONTENT_REQUEST });
  return axios
    .post(`${API_KEY}wc/content/landing_page/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('landingPageImageContent:', res.data.msg);
      dispatch({
        type: types.LANDING_PAGE_IMAGE_CONTENT_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('landingPageImageContentError:', err);
      dispatch({ type: types.LANDING_PAGE_IMAGE_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// EMAIL TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. GENERATE EMAIL
export const generateEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.GENERATE_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}general/email/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('generateEmailRes:', res.data.msg);
      dispatch({ type: types.GENERATE_EMAIL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('generateEmailError:', err);
      dispatch({ type: types.GENERATE_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 2. REWRITE EMAIL
export const rewriteEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REWRITE_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}email/rewrite/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('rewriteEmailRes:', res.data.msg);
      dispatch({ type: types.REWRITE_EMAIL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('rewriteEmailError:', err);
      dispatch({ type: types.REWRITE_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 3. REPLY TO EMAIL
export const replyToEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.REPLY_TO_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}generate/email/answer/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('replyToEmailRes:', res.data.msg);
      dispatch({ type: types.REPLY_TO_EMAIL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('replyToEmailError:', err);
      dispatch({ type: types.REPLY_TO_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 4. SALES EMAIL V1
export const salesEmailV1 = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SALES_EMAIL_V1_REQUEST });
  return axios
    .post(`${API_KEY}email/sales/v1/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('salesEmailV1:', res.data.msg);
      dispatch({ type: types.SALES_EMAIL_V1_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('salesEmailV1Error:', err);
      dispatch({ type: types.SALES_EMAIL_V1_FAILURE, payload: err });
      throw err;
    });
};

// 5. SALES EMAIL V2
export const salesEmailV2 = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SALES_EMAIL_V2_REQUEST });
  return axios
    .post(`${API_KEY}email/sales/v2/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('salesEmailV2:', res.data.msg);
      dispatch({ type: types.SALES_EMAIL_V2_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('salesEmailV2Error:', err);
      dispatch({ type: types.SALES_EMAIL_V2_FAILURE, payload: err });
      throw err;
    });
};

// 6. PROMOTION EMAIL
export const promotionEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.PROMOTION_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}email/promotion/e_mail/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('promotionEmail:', res.data.msg);
      dispatch({ type: types.PROMOTION_EMAIL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('promotionEmailError:', err);
      dispatch({ type: types.PROMOTION_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 7. EMAIL SUBJECT LINE
export const emailSubjectLine = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.EMAIL_SUBJECT_LINE_REQUEST });
  return axios
    .post(`${API_KEY}email/subject/line/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('emailSubjectLine:', res.data.msg);
      dispatch({ type: types.EMAIL_SUBJECT_LINE_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('emailSubjectLineError:', err);
      dispatch({ type: types.EMAIL_SUBJECT_LINE_FAILURE, payload: err });
      throw err;
    });
};

// 8. ABANDONED CART EMAILS
export const abandonedCartEmails = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.ABANDONED_CART_EMAILS_REQUEST });
  return axios
    .post(`${API_KEY}email/abandoned/art/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('abandonedCartEmails:', res.data.msg);
      dispatch({
        type: types.ABANDONED_CART_EMAILS_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('abandonedCartEmailsError:', err);
      dispatch({ type: types.ABANDONED_CART_EMAILS_FAILURE, payload: err });
      throw err;
    });
};

// 9. LEAD MAGNET IDEAS
export const leadMagnetIdeas = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.LEAD_MAGNET_IDEAS_REQUEST });
  return axios
    .post(`${API_KEY}email/magnet/ideas/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('leadMagnetIdeas:', res.data.msg);
      dispatch({ type: types.LEAD_MAGNET_IDEAS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('leadMagnetIdeasError:', err);
      dispatch({ type: types.LEAD_MAGNET_IDEAS_FAILURE, payload: err });
      throw err;
    });
};

// 10. NEWSLETTER EMAIL
export const newsletterEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.NEWSLETTER_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}email/newsletter/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('newsletterEmail:', res.data.msg);
      dispatch({ type: types.NEWSLETTER_EMAIL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('newsletterEmailError:', err);
      dispatch({ type: types.NEWSLETTER_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 11. COLD EMAIL
export const coldEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.COLD_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}email/cold/email/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('coldEmail:', res.data.msg);
      dispatch({ type: types.COLD_EMAIL_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('coldEmailError:', err);
      dispatch({ type: types.COLD_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 12. FOLLOW UP COLD EMAIL
export const followUpColdEmails = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.FOLLOW_UP_COLD_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}email/follow_up/cold_email/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('followUpColdEmails:', res.data.msg);
      dispatch({
        type: types.FOLLOW_UP_COLD_EMAIL_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('followUpColdEmailsError:', err);
      dispatch({ type: types.FOLLOW_UP_COLD_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// APPLICATION TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. GENERATE EMAIL
export const generateApplication = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.GENERATE_APPLICATION_REQUEST });
  return axios
    .post(`${API_KEY}application/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('generateApplicationRes:', res.data.msg);
      dispatch({
        type: types.GENERATE_APPLICATION_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('generateApplicationError:', err);
      dispatch({ type: types.GENERATE_APPLICATION_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// ECOMMERCE TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. PRODUCT DESCRIPTION
export const productDescription = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.PRODUCT_DESCRIPTION_REQUEST });
  return axios
    .post(`${API_KEY}e_commerce/product/description/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('productDescription:', res.data.msg);
      dispatch({
        type: types.PRODUCT_DESCRIPTION_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('productDescriptionError:', err);
      dispatch({ type: types.PRODUCT_DESCRIPTION_FAILURE, payload: err });
      throw err;
    });
};

// 2. TAGLINE GENERATOR
export const taglineGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.TAGLINE_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}e_commerce/tagline/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('taglineGenerator:', res.data.msg);
      dispatch({ type: types.TAGLINE_GENERATOR_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('taglineGeneratorError:', err);
      dispatch({ type: types.TAGLINE_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 3. OPTIMIZE EBAY LISTING
export const optimizeEbayListing = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.OPTIMIZE_EBAY_LISTING_REQUEST });
  return axios
    .post(`${API_KEY}e_commerce/optimize/eBay_listing/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('optimizeEbayListing:', res.data.msg);
      dispatch({
        type: types.OPTIMIZE_EBAY_LISTING_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('optimizeEbayListingError:', err);
      dispatch({ type: types.OPTIMIZE_EBAY_LISTING_FAILURE, payload: err });
      throw err;
    });
};

// 4. AMAZON PRODUCT DESCRIPTION
export const amazonProductDescription = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.AMAZON_PRODUCT_DESCRIPTION_REQUEST });
  return axios
    .post(`${API_KEY}e_commerce/amazon/product/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('amazonProductDescription:', res.data.msg);
      dispatch({
        type: types.AMAZON_PRODUCT_DESCRIPTION_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('amazonProductDescriptionError:', err);
      dispatch({ type: types.AMAZON_PRODUCT_DESCRIPTION_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// IDEA GENERATION
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. NICHE IDEA GENERATOR
export const nicheIdeaGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.NICHE_IDEA_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}idea/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('nicheIdeaGenerator:', res.data.msg);
      dispatch({
        type: types.NICHE_IDEA_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('nicheIdeaGeneratorError:', err);
      dispatch({ type: types.NICHE_IDEA_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// IMAGE PROMPTS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. LOGO DESIGN IDEAS
export const logoDesignIdeas = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.LOGO_DESIGN_IDEAS_REQUEST });
  return axios
    .post(`${API_KEY}image/logo/design/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('logoDesignIdeas:', res.data.msg);
      dispatch({ type: types.LOGO_DESIGN_IDEAS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('logoDesignIdeasError:', err);
      dispatch({ type: types.LOGO_DESIGN_IDEAS_FAILURE, payload: err });
      throw err;
    });
};

// 2. AI ART
export const aiArt = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.AIR_ART_REQUEST });
  return axios
    .post(`${API_KEY}image/aI_art/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('logoDesignIdeas:', res.data.msg);
      dispatch({ type: types.AIR_ART_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('logoDesignIdeasError:', err);
      dispatch({ type: types.AIR_ART_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// REPURPOSE CONTENT
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. VIDEO TO ARTICLE CONVERTER
export const videoToArticleConverter = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.VIDEO_TO_ARTICLE_CONVERTER_REQUEST });
  return axios
    .post(`${API_KEY}re_purpose/video/article/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('videoToArticleConverter:', res.data.msg);
      dispatch({
        type: types.VIDEO_TO_ARTICLE_CONVERTER_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('videoToArticleConverterError:', err);
      dispatch({ type: types.VIDEO_TO_ARTICLE_CONVERTER_FAILURE, payload: err });
      throw err;
    });
};

// 2. ARTICLE TO VIDEO SCRIPT CONVERTER
export const articleToVideoConverter = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.ARTICLE_TO_VIDEO_SCRIPT_CONVERTER_REQUEST });
  return axios
    .post(`${API_KEY}re_purpose/article/video/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('articleToVideoConverter:', res.data.msg);
      dispatch({
        type: types.ARTICLE_TO_VIDEO_SCRIPT_CONVERTER_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('articleToVideoConverterError:', err);
      dispatch({
        type: types.ARTICLE_TO_VIDEO_SCRIPT_CONVERTER_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// 3. BLOG TO REELS SCRIPT
export const blogToReelsScript = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.BLOG_TO_REELS_SCRIPT_REQUEST });
  return axios
    .post(`${API_KEY}re_purpose/blog/reels/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('blogToReelsScript:', res.data.msg);
      dispatch({
        type: types.BLOG_TO_REELS_SCRIPT_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('blogToReelsScriptError:', err);
      dispatch({ type: types.BLOG_TO_REELS_SCRIPT_FAILURE, payload: err });
      throw err;
    });
};

// 4. YOUTUBE VIDEO TO BLOGPOST
export const youtubeVideoToBlogpost = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.YOUTUBE_VIDEO_TO_BLOGPOST_REQUEST });
  return axios
    .post(`${API_KEY}re_purpose/ytvideo/blog/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('youtubeVideoToBlogpost:', res.data.msg);
      dispatch({
        type: types.YOUTUBE_VIDEO_TO_BLOGPOST_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('youtubeVideoToBlogpostError:', err);
      dispatch({ type: types.YOUTUBE_VIDEO_TO_BLOGPOST_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// HR TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. JOB DESCRIPTION GENERATOR
export const jobDescriptionGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.JOB_DESCRIPTION_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}hr/job/description/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('jobDescriptionGenerator:', res.data.msg);
      dispatch({
        type: types.JOB_DESCRIPTION_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('jobDescriptionGeneratorError:', err);
      dispatch({ type: types.JOB_DESCRIPTION_GENERATOR_FAILURE, payload: err });
      throw err;
    });
};

// 2. INTERVIEW SCHEDULING EMAIL GENERATOR
export const interviewSchedulingEmailGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INTERVIEW_SCHEDULING_EMAIL_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}hr/interview/scheduling/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('interviewSchedulingEmailGenerator:', res.data.msg);
      dispatch({
        type: types.INTERVIEW_SCHEDULING_EMAIL_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('interviewSchedulingEmailGeneratorError:', err);
      dispatch({
        type: types.INTERVIEW_SCHEDULING_EMAIL_GENERATOR_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// 3. EMPLOYEE CONFIRMATION EMAIL
export const employeeConfirmationEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.EMPLOYEE_CONFIRMATION_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}hr/mail/confirmation/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('employeeConfirmationEmail:', res.data.msg);
      dispatch({
        type: types.EMPLOYEE_CONFIRMATION_EMAIL_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('employeeConfirmationEmailError:', err);
      dispatch({ type: types.EMPLOYEE_CONFIRMATION_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 4. ONBOARDING PROCESS EMAIL
export const onboardingProcessEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.ONBOARDING_PROCESS_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}hr/on_boarding/email/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('onboardingProcessEmail:', res.data.msg);
      dispatch({
        type: types.ONBOARDING_PROCESS_EMAIL_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('onboardingProcessEmailError:', err);
      dispatch({ type: types.ONBOARDING_PROCESS_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 5. JOB REJECTION EMAIL
export const jobRejectionEmail = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.JOB_REJECTION_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}hr/job/rejection/email/generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('jobRejectionEmail:', res.data.msg);
      dispatch({
        type: types.JOB_REJECTION_EMAIL_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('jobRejectionEmailError:', err);
      dispatch({ type: types.JOB_REJECTION_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 6. EMPLOYEE SURVEY QUESTIONAIRE GENERATOR
export const employeeSurveyQuestionaireGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.JOB_REJECTION_EMAIL_REQUEST });
  return axios
    .post(`${API_KEY}hr/survey/questionnaire/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('employeeSurveyQuestionaireGenerator:', res.data.msg);
      dispatch({
        type: types.JOB_REJECTION_EMAIL_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('employeeSurveyQuestionaireGeneratorError:', err);
      dispatch({ type: types.JOB_REJECTION_EMAIL_FAILURE, payload: err });
      throw err;
    });
};

// 7. EMPLOYEE REFERRAL EMAIL GENERATOR
export const employeeReferralEmailGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.EMPLOYEE_REFERRAL_EMAIL_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}hr/referral/email_generator/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('employeeReferralEmailGenerator:', res.data.msg);
      dispatch({
        type: types.EMPLOYEE_REFERRAL_EMAIL_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('employeeReferralEmailGeneratorError:', err);
      dispatch({
        type: types.EMPLOYEE_REFERRAL_EMAIL_GENERATOR_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// 8. EXIT INTERVIEW QUESTIONNAIRE GENERATOR
export const exitInterviewQuestionnaireGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.EXIT_INTERVIEW_QUESTIONNAIRE_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}hr/exit/interview/questionnaire/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('exitInterviewQuestionnaireGenerator:', res.data.msg);
      dispatch({
        type: types.EXIT_INTERVIEW_QUESTIONNAIRE_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('exitInterviewQuestionnaireGeneratorError:', err);
      dispatch({
        type: types.EXIT_INTERVIEW_QUESTIONNAIRE_GENERATOR_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// 9. INTERVIEW ASSESMENT QUESTIONNAIRE GENERATOR
export const interviewAssesmentQuestionnaireGenerator = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INTERVIEW_ASSESMENT_QUESTIONNAIRE_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}hr/interview/assessment/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('interviewAssesmentQuestionnaireGenerator:', res.data.msg);
      dispatch({
        type: types.INTERVIEW_ASSESMENT_QUESTIONNAIRE_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('interviewAssesmentQuestionnaireGeneratorError:', err);
      dispatch({
        type: types.INTERVIEW_ASSESMENT_QUESTIONNAIRE_GENERATOR_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// 10. INTERVIEW OR AI FEEDBACK
export const interViewOrAiFeedback = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.INTERVIEW_OR_AI_FEEDBACK_REQUEST });
  return axios
    .post(`${API_KEY}hr/interview/feedback/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('interViewOrAiFeedback:', res.data.msg);
      dispatch({
        type: types.INTERVIEW_OR_AI_FEEDBACK_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('interViewOrAiFeedbackError:', err);
      dispatch({ type: types.INTERVIEW_OR_AI_FEEDBACK_FAILURE, payload: err });
      throw err;
    });
};

// 11. FUN FRIDAY IDEAS
export const funFridayIdeas = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.FUN_FRIDAY_IDEAS_REQUEST });
  return axios
    .post(`${API_KEY}hr/friday/ideas/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('funFridayIdeas:', res.data.msg);
      dispatch({ type: types.FUN_FRIDAY_IDEAS_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('funFridayIdeasError:', err);
      dispatch({ type: types.FUN_FRIDAY_IDEAS_FAILURE, payload: err });
      throw err;
    });
};

// 12. POTENTIAL CANDIDATE REACHOUT EMAIL GENERATOR
export const potentialCandidate = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.POTENTIAL_CANDIDATE_REACHOUT_EMAIL_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}hr/potential/candidate/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('potentialCandidate:', res.data.msg);
      dispatch({
        type: types.POTENTIAL_CANDIDATE_REACHOUT_EMAIL_GENERATOR_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('potentialCandidateError:', err);
      dispatch({
        type: types.POTENTIAL_CANDIDATE_REACHOUT_EMAIL_GENERATOR_FAILURE,
        payload: err,
      });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// MUSIC TOOLS
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. SONG LYRICS DESIGNER
export const songLyricsDesigner = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.SONG_LYRICS_DESIGNER_REQUEST });
  return axios
    .post(`${API_KEY}music/lyrics/designer/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('songLyricsDesigner:', res.data.msg);
      dispatch({
        type: types.SONG_LYRICS_DESIGNER_SUCCESS,
        payload: res.data.msg,
      });
      return res;
    })
    .catch(err => {
      console.log('songLyricsDesignerError:', err);
      dispatch({ type: types.SONG_LYRICS_DESIGNER_FAILURE, payload: err });
      throw err;
    });
};

// -------------------------------------------------------------------------------------------------------------------------------------
// WEB STORY
// -------------------------------------------------------------------------------------------------------------------------------------

// 1. GENERATE WEB STORY
export const generateWebStory = payload => dispatch => {
  const { formData, token } = payload;
  console.log('checkingTHeDataIsComingCorect:', formData, token);
  dispatch({ type: types.GENERATE_WEB_STORY_REQUEST });
  return axios
    .post(`${API_KEY}webstory/by_url/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      console.log('generateWebStoryRes:', res.data.msg);
      dispatch({ type: types.GENERATE_WEB_STORY_SUCCESS, payload: res.data.msg });
      return res;
    })
    .catch(err => {
      console.log('generateWebStoryError:', err);
      dispatch({ type: types.GENERATE_WEB_STORY_FAILURE, payload: err });
      throw err;
    });
};

// Reset File Reducer
export const resetFileReducer = () => dispatch => {
  dispatch({ type: types.RESET_FILE_REDUCER_REQUEST });
  return 'Logout Successful';
};
