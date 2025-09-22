import React from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #e6e6fa;
  padding: 50px;
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
`;

const ContentWrapper = styled.div`
  display: flex;
  width: 1000px; /* Độ rộng tổng thể */
  height: auto; /* Chiều cao tổng thể */
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0.3, 0.2, 19, 0.2);
`;

const LeftPanel = styled.div`
  flex: 1; /* Chiếm khoảng 50% */
  background: white;
  padding: 40px 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const RightPanel = styled.div`
  flex: 1; /* Chiếm khoảng 50% */
  /* Sử dụng background tương tự hình ảnh */
  background: linear-gradient(135deg, #a52a2a, #800000);
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="rgba(30, 58, 138, 0.7)" d="M0,0 L100,0 L100,100 Z" /><path fill="rgba(15, 28, 63, 0.8)" d="M0,0 L0,100 L100,100 Z" /></svg>');
  background-size: cover;
  background-position: center;
  position: relative;

  /* Thêm hiệu ứng gợn sóng như ảnh */
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    /* Dùng filter hoặc lớp phủ màu để tạo hiệu ứng trừu tượng */
    background: radial-gradient(
        circle at 100% 0%,
        rgba(46, 65, 163, 0.8) 0%,
        rgba(1, 1, 2, 2) 70%
      ),
      linear-gradient(120deg, rgba(20, 50, 150, 0.5), rgba(36, 40, 93, 0.9));
    mix-blend-mode: overlay;
  }
`;

const CopyrightText = styled.p`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(125, 118, 134, 0.7);
  font-size: 10px;
  text-align: center;
  width: 90%;
`;

const AuthLayout = () => {
  return (
    <Container>
      <ContentWrapper>
        <LeftPanel>
          {/* Outlet sẽ render LoginPage hoặc RegisterPage */}
          <Outlet />
        </LeftPanel>
        <RightPanel>
          <CopyrightText>
            © 2024 Gradiator. All rights reserved. Unauthorized use or
            reproduction of any content or materials from this site is
            prohibited. For more information, visit our Terms of Service and
            Privacy Policy.
          </CopyrightText>
        </RightPanel>
      </ContentWrapper>
    </Container>
  );
};

export default AuthLayout;
