import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Helper to construct headers with auth token
const getHeaders = (token, isJson = true) => {
  const headers = {};
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// ================= Async Thunks =================

// Fetch all layout content
export const fetchCMSContent = createAsyncThunk(
  'cms/fetchAll',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      // Parallel fetches for public site configurations
      const [homeRes, projectsRes, resumeRes, contactRes] = await Promise.all([
        fetch(`${API_URL}/home`),
        fetch(`${API_URL}/projects`),
        fetch(`${API_URL}/resume`),
        fetch(`${API_URL}/contact`),
      ]);

      const home = await homeRes.json();
      const projects = await projectsRes.json();
      const resume = await resumeRes.json(); // { education, skills, aboutMe }
      const contact = await contactRes.json();

      // Return unified dashboard data structure
      return {
        home,
        projects,
        education: resume.education || [],
        skills: resume.skills || [],
        aboutMe: resume.aboutMe || [],
        contact,
      };
    } catch (err) {
      return rejectWithValue('Failed to load portfolio layouts.');
    }
  }
);

// Update Home info
export const updateHomeContent = createAsyncThunk(
  'cms/updateHome',
  async (formData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/home`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update Home.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// Projects Thunks
export const createProject = createAsyncThunk(
  'cms/createProject',
  async (projectData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(projectData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to create project.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const updateProject = createAsyncThunk(
  'cms/updateProject',
  async ({ id, projectData }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/projects/${id}`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(projectData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update project.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const deleteProject = createAsyncThunk(
  'cms/deleteProject',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/projects/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
      if (!response.ok) {
        const data = await response.json();
        return rejectWithValue(data.error || 'Failed to delete project.');
      }
      return id;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// Education Thunks
export const addEducation = createAsyncThunk(
  'cms/addEducation',
  async (eduData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/education`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(eduData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to add education.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const updateEducation = createAsyncThunk(
  'cms/updateEducation',
  async ({ id, eduData }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/education/${id}`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(eduData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update education.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const deleteEducation = createAsyncThunk(
  'cms/deleteEducation',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/education/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
      if (!response.ok) {
        const data = await response.json();
        return rejectWithValue(data.error || 'Failed to delete education.');
      }
      return id;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// Skills Thunks
export const addSkill = createAsyncThunk(
  'cms/addSkill',
  async (skillData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/skills`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(skillData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to add skill.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const updateSkill = createAsyncThunk(
  'cms/updateSkill',
  async ({ id, skillData }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/skills/${id}`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(skillData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update skill.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const deleteSkill = createAsyncThunk(
  'cms/deleteSkill',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/skills/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
      if (!response.ok) {
        const data = await response.json();
        return rejectWithValue(data.error || 'Failed to delete skill.');
      }
      return id;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// About Me Key-Value Upsert
export const upsertAboutItem = createAsyncThunk(
  'cms/upsertAbout',
  async ({ key, value }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/about`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify({ key, value }),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update About item.');
      return data; // { id, key, value }
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const deleteAboutItem = createAsyncThunk(
  'cms/deleteAbout',
  async (key, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/resume/about/${key}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
      if (!response.ok) {
        const data = await response.json();
        return rejectWithValue(data.error || 'Failed to delete About item.');
      }
      return key;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// Update Contact Settings
export const updateContactInfo = createAsyncThunk(
  'cms/updateContact',
  async (contactData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/contact`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(contactData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update Contact Settings.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// Contact messages sent from portfolio
export const fetchMessages = createAsyncThunk(
  'cms/fetchMessages',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/contact/messages`, {
        headers: getHeaders(token),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to fetch messages.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const toggleMessageRead = createAsyncThunk(
  'cms/toggleMessageRead',
  async ({ id, isRead }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/contact/messages/${id}/read`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify({ isRead }),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to toggle read state.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const deleteMessage = createAsyncThunk(
  'cms/deleteMessage',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/contact/messages/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
      if (!response.ok) {
        const data = await response.json();
        return rejectWithValue(data.error || 'Failed to delete message.');
      }
      return id;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// Rich documents CRUD
export const fetchRichDocs = createAsyncThunk(
  'cms/fetchRichDocs',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/rich-content`);
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to fetch rich documents.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const createRichDoc = createAsyncThunk(
  'cms/createRichDoc',
  async (docData, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/rich-content`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(docData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to create document.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const updateRichDoc = createAsyncThunk(
  'cms/updateRichDoc',
  async ({ id, docData }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/rich-content/${id}`, {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(docData),
      });
      const data = await response.json();
      if (!response.ok) return rejectWithValue(data.error || 'Failed to update document.');
      return data;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

export const deleteRichDoc = createAsyncThunk(
  'cms/deleteRichDoc',
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const response = await fetch(`${API_URL}/rich-content/${id}`, {
        method: 'DELETE',
        headers: getHeaders(token),
      });
      if (!response.ok) {
        const data = await response.json();
        return rejectWithValue(data.error || 'Failed to delete document.');
      }
      return id;
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

// ================= CMS Slice Definition =================

const cmsSlice = createSlice({
  name: 'cms',
  initialState: {
    home: {},
    projects: [],
    education: [],
    skills: [],
    aboutMe: [],
    contact: {},
    messages: [],
    richDocuments: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearCMSError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchCMSContent
      .addCase(fetchCMSContent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCMSContent.fulfilled, (state, action) => {
        state.loading = false;
        state.home = action.payload.home;
        state.projects = action.payload.projects;
        state.education = action.payload.education;
        state.skills = action.payload.skills;
        state.aboutMe = action.payload.aboutMe;
        state.contact = action.payload.contact;
      })
      .addCase(fetchCMSContent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // updateHomeContent
      .addCase(updateHomeContent.fulfilled, (state, action) => {
        state.home = action.payload;
      })

      // createProject
      .addCase(createProject.fulfilled, (state, action) => {
        state.projects.push(action.payload);
      })
      // updateProject
      .addCase(updateProject.fulfilled, (state, action) => {
        const idx = state.projects.findIndex(p => p.id === action.payload.id);
        if (idx !== -1) state.projects[idx] = action.payload;
      })
      // deleteProject
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.projects = state.projects.filter(p => p.id !== action.payload);
      })

      // addEducation
      .addCase(addEducation.fulfilled, (state, action) => {
        state.education.unshift(action.payload);
      })
      // updateEducation
      .addCase(updateEducation.fulfilled, (state, action) => {
        const idx = state.education.findIndex(e => e.id === action.payload.id);
        if (idx !== -1) state.education[idx] = action.payload;
      })
      // deleteEducation
      .addCase(deleteEducation.fulfilled, (state, action) => {
        state.education = state.education.filter(e => e.id !== action.payload);
      })

      // addSkill
      .addCase(addSkill.fulfilled, (state, action) => {
        state.skills.push(action.payload);
      })
      // updateSkill
      .addCase(updateSkill.fulfilled, (state, action) => {
        const idx = state.skills.findIndex(s => s.id === action.payload.id);
        if (idx !== -1) state.skills[idx] = action.payload;
      })
      // deleteSkill
      .addCase(deleteSkill.fulfilled, (state, action) => {
        state.skills = state.skills.filter(s => s.id !== action.payload);
      })

      // upsertAboutItem
      .addCase(upsertAboutItem.fulfilled, (state, action) => {
        const idx = state.aboutMe.findIndex(a => a.key === action.payload.key);
        if (idx !== -1) {
          state.aboutMe[idx] = action.payload;
        } else {
          state.aboutMe.push(action.payload);
        }
      })
      // deleteAboutItem
      .addCase(deleteAboutItem.fulfilled, (state, action) => {
        state.aboutMe = state.aboutMe.filter(a => a.key !== action.payload);
      })

      // updateContactInfo
      .addCase(updateContactInfo.fulfilled, (state, action) => {
        state.contact = action.payload;
      })

      // fetchMessages
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // toggleMessageRead
      .addCase(toggleMessageRead.fulfilled, (state, action) => {
        const idx = state.messages.findIndex(m => m.id === action.payload.id);
        if (idx !== -1) state.messages[idx].isRead = action.payload.isRead;
      })
      // deleteMessage
      .addCase(deleteMessage.fulfilled, (state, action) => {
        state.messages = state.messages.filter(m => m.id !== action.payload);
      })

      // fetchRichDocs
      .addCase(fetchRichDocs.fulfilled, (state, action) => {
        state.richDocuments = action.payload;
      })
      // createRichDoc
      .addCase(createRichDoc.fulfilled, (state, action) => {
        state.richDocuments.unshift(action.payload);
      })
      // updateRichDoc
      .addCase(updateRichDoc.fulfilled, (state, action) => {
        const idx = state.richDocuments.findIndex(d => d.id === action.payload.id);
        if (idx !== -1) state.richDocuments[idx] = action.payload;
      })
      // deleteRichDoc
      .addCase(deleteRichDoc.fulfilled, (state, action) => {
        state.richDocuments = state.richDocuments.filter(d => d.id !== action.payload);
      });
  }
});

export const { clearCMSError } = cmsSlice.actions;
export default cmsSlice.reducer;
