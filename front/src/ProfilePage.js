import React, { useState } from 'react'; // useState-> 편집 모드 여부(isEditing)와 폼 데이터(formData) 상태 관리
import './ProfilePage.css';
import apiService from './apiService';


const ProfilePage = ({ user, onBack }) => {
const [isEditing, setIsEditing] = useState(false);  

  //false → 기본은 보기 모드
  // true → 편집 모드
  // 이 값 하나로
  // Edit Profile 버튼 보이기
  // input 필드 보이기
  // 를 전환함
  // 👉 UI 상태 제어용 boolean state의 전형적인 사용

  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    password: ''
  });

  const handleSave = async () => {
    try {
      const result = await apiService.request('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(formData),
      });
  
      setFormData({
        ...result.user,
        password: '',
      });
      setIsEditing(false);
  
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  
  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-layout">

      {/* profile-page
      화면 전체 wrapper (배경, 중앙 정렬용)
      profile-card
      카드 UI (그림자, 둥근 모서리)
      profile-layout
      왼쪽 / 오른쪽 나누는 flex 컨테이너 */}

          {/* LEFT: AVATAR */}
          <div className="avatar-panel">
            <div>
              <img className="avatar" src={user?.avatarUrl || "/profile.png"} alt="profile"/> 
              <div className="avatar-actions">
                <button className="btn btn-secondary">Upload Photo</button>
                <button className="btn btn-danger">Remove</button>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div className="content-panel">
            {/* HEADER */}
            <div className="profile-header">
              <button className="btn btn-ghost back-btn" onClick={onBack}>
                x
              </button>
            </div>

            {/* FORM */}
              {/* VIEW MODE */}
              {!isEditing && (
                <>
                  <div className="actions center">
                    <button
                      className="btn btn-secondary"
                      onClick={() => setIsEditing(true)}
                    >
                      Edit Profile
                    </button>
                  </div>
                </>
              )}

              {/* EDIT MODE */}
              {isEditing && (
                <>
                  <div className="form-row">
                    <div className="field">
                      <label>First Name</label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                      />
                    </div>

                    <div className="field">
                      <label>Last Name</label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label>Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="field">
                    <label>Password</label>
                    <input
                      type="password"
                      placeholder="Leave blank to keep current password"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                  </div>
                  <div className="actions">
                    <button
                      className="btn btn-primary"
                      onClick={handleSave}
                    >
                      Save
                    </button>
                  </div>
                </>
              )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
